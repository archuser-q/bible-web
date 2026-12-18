package com.example.backend.importer;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.Resource;
import org.springframework.core.io.support.PathMatchingResourcePatternResolver;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.example.backend.book.Book;
import com.example.backend.book.BookRepository;
import com.example.backend.verse.Verse;
import com.example.backend.verse.VerseRepository;

@Component
public class BibleImporter implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(BibleImporter.class);

    private static final String ESV_PATTERN = "classpath:bible/esv/*.md";
    private static final int LAST_OLD_TESTAMENT_BOOK_ID = 39;

    private static final Pattern FILE_NAME_PATTERN = Pattern.compile("^(\\d+)_.*\\.md$");
    private static final Pattern BOOK_TITLE_PATTERN = Pattern.compile("^#\\s+(.+)$");
    private static final Pattern CHAPTER_PATTERN = Pattern.compile("^##\\s+Chapter\\s+(\\d+)$");
    private static final Pattern VERSE_PATTERN = Pattern.compile("^(\\d+)\\.\\s+(.+)$");

    private final BookRepository bookRepository;
    private final VerseRepository verseRepository;

    public BibleImporter(BookRepository bookRepository, VerseRepository verseRepository) {
        this.bookRepository = bookRepository;
        this.verseRepository = verseRepository;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) throws IOException {
        long existingVerses = verseRepository.count();

        if (existingVerses > 0) {
            log.info("Bible data already imported ({} verses), skipping import", existingVerses);
            return;
        }

        Resource[] resources = new PathMatchingResourcePatternResolver().getResources(ESV_PATTERN);

        List<Resource> sortedResources = Arrays.stream(resources)
                .sorted(Comparator.comparing(Resource::getFilename))
                .toList();

        log.info("Importing {} book files...", sortedResources.size());

        for (Resource resource : sortedResources) {
            importBook(resource);
        }

        log.info("Import finished: {} books, {} verses", bookRepository.count(), verseRepository.count());
    }

    private void importBook(Resource resource) throws IOException {
        String fileName = resource.getFilename();
        short bookId = parseBookId(fileName);

        List<String> lines = readLines(resource);
        String bookName = findBookName(lines, fileName);
        String testament = bookId <= LAST_OLD_TESTAMENT_BOOK_ID ? "OT" : "NT";

        Book book = bookRepository.save(new Book(bookId, bookName, testament));

        List<Verse> verses = parseVerses(book, lines, fileName);
        verseRepository.saveAll(verses);

        log.info("Imported {} ({} verses)", bookName, verses.size());
    }

    private short parseBookId(String fileName) {
        Matcher matcher = FILE_NAME_PATTERN.matcher(fileName);

        if (!matcher.matches()) {
            throw new IllegalStateException("Unexpected file name: " + fileName);
        }

        String idText = matcher.group(1);
        return Short.parseShort(idText);
    }

    private List<String> readLines(Resource resource) throws IOException {
        byte[] bytes = resource.getInputStream().readAllBytes();
        String content = new String(bytes, StandardCharsets.UTF_8);

        return content.lines().toList();
    }

    private String findBookName(List<String> lines, String fileName) {
        for (String line : lines) {
            Matcher matcher = BOOK_TITLE_PATTERN.matcher(line.trim());

            if (matcher.matches()) {
                return matcher.group(1).trim();
            }
        }

        throw new IllegalStateException("No book title found in " + fileName);
    }

    private List<Verse> parseVerses(Book book, List<String> lines, String fileName) {
        List<Verse> verses = new ArrayList<>();
        int currentChapter = 0;

        for (String rawLine : lines) {
            String line = rawLine.trim();

            if (line.isEmpty()) {
                continue;
            }

            Matcher chapterMatcher = CHAPTER_PATTERN.matcher(line);
            if (chapterMatcher.matches()) {
                currentChapter = Integer.parseInt(chapterMatcher.group(1));
                continue;
            }

            if (BOOK_TITLE_PATTERN.matcher(line).matches()) {
                continue;
            }

            Matcher verseMatcher = VERSE_PATTERN.matcher(line);
            if (verseMatcher.matches()) {
                int verseNumber = Integer.parseInt(verseMatcher.group(1));
                String text = verseMatcher.group(2).trim();

                verses.add(new Verse(book, currentChapter, verseNumber, text));
                continue;
            }

            log.warn("Skipping unrecognized line in {}: {}", fileName, line);
        }

        return verses;
    }
}
