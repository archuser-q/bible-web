package com.example.backend.verse;

import java.util.List;

public record ChapterResponse(Short bookId, String bookName, int chapter, List<VerseResponse> verses) {
}
