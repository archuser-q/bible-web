package com.example.backend.book;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface BookRepository extends JpaRepository<Book, Short> {

    Optional<Book> findByName(String name);
}
