package com.example.backend.book;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.example.backend.verse.VerseRepository;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookRepository bookRepository;
    private final VerseRepository verseRepository;

    public BookController(BookRepository bookRepository, VerseRepository verseRepository) {
        this.bookRepository = bookRepository;
        this.verseRepository = verseRepository;
    }

    @GetMapping
    public List<BookResponse> getBooks() {
        List<Book> books = bookRepository.findAll(Sort.by("id"));

        return books.stream()
                .map(BookResponse::from)
                .toList();
    }

    @GetMapping("/{bookId}")
    public BookDetailResponse getBook(@PathVariable Short bookId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Book not found"));

        Integer maxChapter = verseRepository.findMaxChapterByBookId(bookId);
        int chapterCount = maxChapter == null ? 0 : maxChapter;

        return BookDetailResponse.from(book, chapterCount);
    }
}
