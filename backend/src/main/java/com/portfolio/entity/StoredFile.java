package com.portfolio.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** An uploaded file. It lives in the database because a hosted server's own disk is wiped on every restart. */
@Entity
@Table(name = "stored_files")
@Getter @NoArgsConstructor @AllArgsConstructor
public class StoredFile {

    /** The part of the address after "/uploads/". */
    @Id
    private String path;

    @Column(nullable = false, columnDefinition = "bytea")
    private byte[] data;
}
