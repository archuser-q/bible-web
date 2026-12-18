package com.example.backend.verse;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface VerseRepository extends JpaRepository<Verse, Long> {

    List<Verse> findByBookIdAndChapterOrderByVerseNumber(Short bookId, int chapter);

    @Query("select max(v.chapter) from Verse v where v.book.id = :bookId")
    Integer findMaxChapterByBookId(@Param("bookId") Short bookId);
}
