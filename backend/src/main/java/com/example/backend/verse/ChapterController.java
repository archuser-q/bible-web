package com.example.backend.verse;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.example.backend.book.Book;
import com.example.backend.book.BookRepository;

@RestController
@RequestMapping("/api/books/{bookId}/chapters")
public class ChapterController {

    private final BookRepository bookRepository;
    private final VerseRepository verseRepository;

    public ChapterController(BookRepository bookRepository, VerseRepository verseRepository) {
        this.bookRepository = bookRepository;
        this.verseRepository = verseRepository;
    }

    @GetMapping("/{chapter}")
    public ChapterResponse getChapter(@PathVariable Short bookId, @PathVariable int chapter) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Book not found"));

        List<Verse> verses = verseRepository.findByBookIdAndChapterOrderByVerseNumber(bookId, chapter);

        if (verses.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Chapter not found");
        }

        List<VerseResponse> verseResponses = verses.stream()
                .map(VerseResponse::from)
                .toList();

        return new ChapterResponse(book.getId(), book.getName(), chapter, verseResponses);
    }
}
