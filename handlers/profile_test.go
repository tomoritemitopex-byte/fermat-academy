package handlers

import "testing"

func TestGetLevelBoundaries(t *testing.T) {
	cases := []struct {
		xp   int
		want int
	}{
		{0, 1},
		{499, 1},
		{500, 2},
		{1499, 2},
		{1500, 3},
		{3499, 3},
		{3500, 4},
		{6999, 4},
		{7000, 5},
		{14999, 5},
		{15000, 6},
		{30999, 6},
		{31000, 7},
		{62999, 7},
		{63000, 8},
		{100000, 8},
	}
	for _, tc := range cases {
		if got := getLevel(tc.xp); got != tc.want {
			t.Errorf("getLevel(%d) = %d, want %d", tc.xp, got, tc.want)
		}
	}
}
