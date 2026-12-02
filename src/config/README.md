# Configuration Guide

This directory contains all modular configuration files for the Firefly theme.

## Structure

```
src/config/
├── index.ts                  # Central export index
├── siteConfig.ts             # Core site settings
├── analyticsConfig.ts        # Analytics (Google Analytics, Umami, 51la, Clarity)
├── announcementConfig.ts     # Announcement banner
├── backgroundWallpaper.ts    # Background wallpaper & hero banner
├── booknavConfig.ts          # Bookmarks page
├── commentConfig.ts          # Comment systems (Twikoo, Waline, Artalk, Giscus, Disqus)
├── coverImageConfig.ts       # Post cover images & random cover APIs
├── displaySettingsConfig.ts  # Display settings panel toggles
├── dynamicConfig.ts          # Moments / dynamic page
├── effectsConfig.ts          # Visual effects (sakura, etc.)
├── expressiveCodeConfig.ts   # Code block highlighting
├── fontConfig.ts             # Font definitions & selection
├── friendsConfig.ts          # Friend links
├── galleryConfig.ts          # Photo gallery albums
├── licenseConfig.ts          # Post license settings
├── mermaidConfig.ts          # Mermaid diagrams
├── musicConfig.ts            # Music player
├── navBarConfig.ts           # Navbar links & LinkPresets
├── pioConfig.ts              # Mascot widget (Spine / Live2D)
├── plantumlConfig.ts         # PlantUML diagrams
├── profileConfig.ts          # Profile (avatar, name, bio, social links)
├── sidebarConfig.ts          # Sidebar widget layout
├── sponsorConfig.ts          # Sponsor / donations
└── README.md                 # This file
```

## Usage

Recommended: import from `@/config`:
```typescript
import { siteConfig, profileConfig } from "@/config";
```

Or import a specific file directly:
```typescript
import { siteConfig } from "@/config/siteConfig";
import { profileConfig } from "@/config/profileConfig";
```
