CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE chunks (
    id bigserial PRIMARY KEY,
    file_path text not null,
    name text not null,
    code text not null,
    embedding vector(1536) not null,
    start_line int not null,
    end_line int not null,
    project text not null
);
