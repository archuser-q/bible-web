package com.example.backend.book;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "book")
public class Book {

    @Id
    private Short id;

    @Column(nullable = false, unique = true, length = 50)
    private String name;

    @Column(nullable = false, length = 2)
    private String testament;

    protected Book() {
    }

    public Book(Short id, String name, String testament) {
        this.id = id;
        this.name = name;
        this.testament = testament;
    }

    public Short getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getTestament() {
        return testament;
    }
}
