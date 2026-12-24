# API reference

Local address: `http://localhost:8080/api`

## Responses

API responses use the same wrapper:

```json
{
  "success": true,
  "message": "Message sent",
  "data": {}
}
```

`message` and `data` can be `null`. When `success` is `false`, `message` says what went wrong.

| Status | Meaning |
| --- | --- |
| 400 | Missing or invalid input |
| 401 | Wrong login, or a missing or expired token |
| 403 | Not allowed |
| 404 | Not found |
| 405 | Method not supported |
| 409 | Conflicts with existing data, such as a duplicate slug |
| 413 | Upload is too large |
| 415 | Content type not supported |
| 500 | Unexpected server error |

## Log in

`POST /auth/login`

```json
{ "email": "you@example.com", "password": "your-password" }
```

`data` contains `token`, `tokenType` and `user`. Send the token with every `/admin` request. It lasts 24 hours.

```text
Authorization: Bearer <token>
```

## Public endpoints

No login is needed. Drafts and hidden items are left out of lists, and asking for one directly returns 404.

| Method | Path | Returns |
| --- | --- | --- |
| GET | `/profile` | Profile |
| GET | `/settings` | Site settings |
| GET | `/projects` | All projects |
| GET | `/projects/featured` | Featured projects |
| GET | `/projects/{id}` | One project |
| GET | `/projects/slug/{slug}` | One project by slug |
| GET | `/blogs` | Published posts |
| GET | `/blogs/published` | Published posts |
| GET | `/blogs/{id}` | One post |
| GET | `/blogs/slug/{slug}` | One post by slug |
| GET | `/case-studies` | All case studies |
| GET | `/case-studies/{id}` | One case study |
| GET | `/case-studies/slug/{slug}` | One case study by slug |
| GET | `/testimonials` | All testimonials |
| GET | `/testimonials/featured` | Featured testimonials |
| GET | `/testimonials/{id}` | One testimonial |
| GET | `/services` | All services |
| GET | `/services/featured` | Featured services |
| GET | `/services/{id}` | One service |
| GET | `/skills`, `/skills/{id}` | All skills, or one |
| GET | `/experiences`, `/experiences/{id}` | All experience, or one |
| GET | `/education`, `/education/{id}` | All education, or one |
| GET | `/certificates`, `/certificates/{id}` | All certificates, or one |
| POST | `/contact` | Sends a contact message |

`POST /contact` takes `name`, `email`, `subject` and `message`. Only `subject` is optional.

```json
{
  "name": "Visitor",
  "email": "visitor@example.com",
  "subject": "New project",
  "message": "Hello Aastha"
}
```

## Admin endpoints

All of these need a token.

### Content

These resources share the same endpoints: `projects`, `blogs`, `case-studies`, `skills`, `experiences`, `education`, `testimonials`, `services` and `certificates`.

| Method | Path | Does |
| --- | --- | --- |
| GET | `/admin/{resource}` | Lists every item, including drafts and hidden ones. Not available for `certificates` |
| POST | `/admin/{resource}` | Creates an item |
| PUT | `/admin/{resource}/{id}` | Updates an item |
| DELETE | `/admin/{resource}/{id}` | Deletes an item |

The fields for each one are in [dto/request](../backend/src/main/java/com/portfolio/dto/request).

### Profile and settings

| Method | Path | Does |
| --- | --- | --- |
| PUT | `/admin/profile` | Updates the profile |
| PUT | `/admin/settings` | Updates site settings |

### Messages

| Method | Path | Does |
| --- | --- | --- |
| GET | `/admin/contact/messages` | Lists messages |
| GET | `/admin/contact/unread-count` | Returns `{ "count": 0 }` |
| PATCH | `/admin/contact/messages/{id}` | Sets any of `read`, `starred` and `archived` |
| PATCH | `/admin/contact/messages/{id}/read` | Marks a message as read |
| DELETE | `/admin/contact/messages/{id}` | Deletes a message |

### Uploads

`POST /admin/upload` takes `multipart/form-data`:

| Field | Required | Notes |
| --- | --- | --- |
| `file` | Yes | Up to 10MB |
| `dir` | No | Folder name. Defaults to `general` |

Allowed types: `jpg`, `jpeg`, `png`, `gif`, `webp`, `avif`, `ico`, `bmp`, `pdf`, `txt`, `md`, `doc`, `docx`, `mp4`, `webm`, `wav`, `mp3`.

`data.url` is a path such as `/uploads/general/<name>.png`. It starts from the server address, not from `/api`.
