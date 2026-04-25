FROM oven/bun:1.2.15

RUN apt-get update \
  && apt-get install -y --no-install-recommends \
    ca-certificates \
    curl \
    docker.io \
    git \
    openssh-client \
    postgresql-client \
  && rm -rf /var/lib/apt/lists/*
