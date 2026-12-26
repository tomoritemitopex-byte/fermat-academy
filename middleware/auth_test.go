package middleware

import "testing"

func TestGenerateTokenIsRandomHex32Bytes(t *testing.T) {
	a := GenerateToken()
	b := GenerateToken()
	if len(a) != 64 {
		t.Fatalf("token length = %d, want 64 hex chars", len(a))
	}
	for _, c := range a {
		if !((c >= '0' && c <= '9') || (c >= 'a' && c <= 'f')) {
			t.Fatalf("token contains non-hex char %q", c)
		}
	}
	if a == b {
		t.Fatal("two generated tokens must not be equal")
	}
}
