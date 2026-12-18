package com.example.backend.book;

public record BookDetailResponse(Short id, String name, String testament, int chapterCount) {

    public static BookDetailResponse from(Book book, int chapterCount) {
        return new BookDetailResponse(book.getId(), book.getName(), book.getTestament(), chapterCount);
    }
}
