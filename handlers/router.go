package handlers

import (
	"net/http"
)

// Router builds the full application mux. Used by the local server (main.go)
// and by the Vercel serverless entry (api/index.go) — one route table.
func Router() *http.ServeMux {
	mux := http.NewServeMux()

	mux.Handle("/static/", http.StripPrefix("/static/", http.FileServer(http.Dir("static"))))

	mux.HandleFunc("/", LandingPage)
	mux.HandleFunc("/login", LoginHandler)
	mux.HandleFunc("/signup", SignupHandler)
	mux.HandleFunc("/logout", LogoutHandler)
	mux.HandleFunc("/lessons", LessonsPage)
	mux.HandleFunc("/lessons/", LessonDetail)
	mux.HandleFunc("/leaderboard", LeaderboardPage)
	mux.HandleFunc("/profile", ProfilePage)
	mux.HandleFunc("/admin", AdminDashboard)
	mux.HandleFunc("/admin/lessons/new", AdminNewLesson)
	mux.HandleFunc("/admin/lessons/", AdminEditLesson)
	mux.HandleFunc("/admin/delete", AdminDeleteLesson)
	mux.HandleFunc("/admin/flagged-qa", AdminFlaggedQA)
	mux.HandleFunc("/api/chat/drfemi", DrFemiChat)
	mux.HandleFunc("/api/chat/admin", AdminChat)

	return mux
}
