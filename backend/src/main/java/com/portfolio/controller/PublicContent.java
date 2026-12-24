package com.portfolio.controller;

import com.portfolio.entity.ExtraFields;
import com.portfolio.exception.ResourceNotFoundException;
import java.util.List;

/** Keeps drafts and hidden content out of the endpoints that need no login. */
final class PublicContent {

    private PublicContent() {}

    static <T extends ExtraFields> List<T> only(List<T> items) {
        return items.stream().filter(ExtraFields::shown).toList();
    }

    static <T extends ExtraFields> T require(T item) {
        if (!item.shown()) throw new ResourceNotFoundException("Not found");
        return item;
    }
}
