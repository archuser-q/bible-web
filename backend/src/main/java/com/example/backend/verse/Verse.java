package com.example.backend.verse;

import com.example.backend.book.Book;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "verse")
public class Verse {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "book_id")
    private Book book;

    @Column(nullable = false)
    private int chapter;

    @Column(name = "verse", nullable = false)
    private int verseNumber;

    @Column(nullable = false, columnDefinition = "text")
    private String text;

    protected Verse() {
    }

    public Verse(Book book, int chapter, int verseNumber, String text) {
        this.book = book;
        this.chapter = chapter;
        this.verseNumber = verseNumber;
        this.text = text;
    }

    public Long getId() {
        return id;
    }

    public Book getBook() {
        return book;
    }

    public int getChapter() {
        return chapter;
    }

    public int getVerseNumber() {
        return verseNumber;
    }

    public String getText() {
        return text;
    }
}
