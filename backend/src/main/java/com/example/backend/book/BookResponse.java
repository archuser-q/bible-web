package com.example.backend.book;

public record BookResponse(Short id, String name, String testament) {

    public static BookResponse from(Book book) {
        return new BookResponse(book.getId(), book.getName(), book.getTestament());
    }
}
