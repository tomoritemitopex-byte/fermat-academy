package main

import (
	"fmt"
	"log"
	"net/http"
	"os"

	"fermat-academy/handlers"
	"fermat-academy/models"
)

func main() {
	models.InitDB()

	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}

	fmt.Printf("Fermat Academy running on http://localhost:%s\n", port)
	log.Fatal(http.ListenAndServe(":"+port, handlers.Router()))
}
