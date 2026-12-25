package main

import "context"

func (s *store) references(ctx context.Context, c Config, r Resource, v row) bool {
	for i, f := range r.Fields {
		target := c.Models[r.Name].Form[f].Reference
		if target == "" || v.Values[i] == "" {
			continue
		}
		found := false
		for _, other := range c.Resources {
			if target != other.Name || !allowed(c, other, "GET") {
				continue
			}
			var rows []row
			var err error
			m := c.Models[target]
			if m.Key != "" {
				rows, err = s.existing(ctx, other, m)
			} else {
				rows, err = s.list(ctx, other)
			}
			if err != nil {
				return false
			}
			for _, item := range rows {
				if item.ID == v.Values[i] {
					found = true
					break
				}
			}
		}
		if !found {
			return false
		}
	}
	return true
}
