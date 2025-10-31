# Py Interview API

A Falcon-based REST API for managing events and comments.

## Running the Server

```bash
uv run -m py_interview.server.app
```

The server runs on `http://localhost:8000`.

## API Endpoints

### Events

#### GET /api/event
List all events.

**Response:**
```json
[
  {
    "uqid": "string",
    "name": "string",
    "description": "string",
    "img_link": "string",
    "number_of_likes": 0,
    "created_at": "2025-10-31T00:00:00",
    "created_by": "string",
    "updated_at": "2025-10-31T00:00:00",
    "updated_by": "string"
  }
]
```

#### POST /api/event
Create or update an event.

**Request Body:**
```json
{
  "uqid": "string (optional, for updates)",
  "name": "string",
  "description": "string",
  "img_link": "string"
}
```

**Response:**
```json
{
  "uqid": "string",
  "name": "string",
  "description": "string",
  "img_link": "string",
  "number_of_likes": 0,
  "created_at": "2025-10-31T00:00:00",
  "created_by": "string",
  "updated_at": "2025-10-31T00:00:00",
  "updated_by": "string"
}
```

#### POST /api/event/like
Like an event.

**Request Body:**
```json
{
  "uqid": "string"
}
```

**Response:**
```json
{
  "success": true
}
```

### Comments

#### GET /api/comment
List comments for a specific event.

**Query Parameters:**
- `event_id` (required): The UUID of the event

**Example:**
```
GET /api/comment?event_id=123e4567-e89b-12d3-a456-426614174000
```

**Response:**
```json
[
  {
    "uqid": "string",
    "event_id": "string",
    "username": "string",
    "content": "string",
    "created_at": "2025-10-31T00:00:00",
    "created_by": "string",
    "updated_at": "2025-10-31T00:00:00",
    "updated_by": "string"
  }
]
```

#### POST /api/comment
Create a new comment.

**Request Body:**
```json
{
  "event_id": "string",
  "username": "string",
  "content": "string"
}
```

**Response:**
```json
{
  "uqid": "string",
  "event_id": "string",
  "username": "string",
  "content": "string",
  "created_at": "2025-10-31T00:00:00",
  "created_by": "string",
  "updated_at": "2025-10-31T00:00:00",
  "updated_by": "string"
}
```

## Error Responses

All endpoints may return error responses in the following format:

```json
{
  "error": "Error message description"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `405` - Method Not Allowed

## Example Usage

### Create an Event
```bash
curl -X POST "http://localhost:8000/api/event" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sample Event",
    "description": "A sample event description",
    "img_link": "https://example.com/image.jpg"
  }'
```

### Get All Events
```bash
curl -X GET "http://localhost:8000/api/event"
```

### Like an Event
```bash
curl -X POST "http://localhost:8000/api/event/like" \
  -H "Content-Type: application/json" \
  -d '{
    "uqid": "event-uuid-here"
  }'
```

### Create a Comment
```bash
curl -X POST "http://localhost:8000/api/comment" \
  -H "Content-Type: application/json" \
  -d '{
    "event_id": "event-uuid-here",
    "username": "john_doe",
    "content": "This is a great event!"
  }'
```

### Get Comments for an Event
```bash
curl -X GET "http://localhost:8000/api/comment?event_id=event-uuid-here"
```