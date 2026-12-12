package main

import (
	"log"
	"net/http"
	"os"

	"fermat-academy/handlers"
	"fermat-academy/models"
)

// Vercel serverless entry: every request lands here; the shared Router
// (handlers.Router) holds the route table. models.InitDB runs once per
// cold start — Neon is a plain Postgres over TCP, so it works as-is.
func init() {
	models.InitDB()
}

// Handler is what Vercel's Go runtime invokes.
func Handler(w http.ResponseWriter, r *http.Request) {
	handlers.Router().ServeHTTP(w, r)
}

// main is unused on Vercel but keeps `go build ./...` green for a main package.
func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}
	log.Fatal(http.ListenAndServe(":"+port, handlers.Router()))
}
