package com.example.backend.verse;

public record VerseResponse(int verse, String text) {

    public static VerseResponse from(Verse verse) {
        return new VerseResponse(verse.getVerseNumber(), verse.getText());
    }
}
