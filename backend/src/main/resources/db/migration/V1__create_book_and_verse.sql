CREATE TABLE book (
    id        SMALLINT     PRIMARY KEY,
    name      VARCHAR(50)  NOT NULL UNIQUE,
    testament VARCHAR(2)   NOT NULL CHECK (testament IN ('OT', 'NT'))
);

CREATE TABLE verse (
    id      BIGSERIAL PRIMARY KEY,
    book_id SMALLINT  NOT NULL REFERENCES book (id),
    chapter INTEGER   NOT NULL,
    verse   INTEGER   NOT NULL,
    text    TEXT      NOT NULL,
    CONSTRAINT uq_verse_position UNIQUE (book_id, chapter, verse)
);
