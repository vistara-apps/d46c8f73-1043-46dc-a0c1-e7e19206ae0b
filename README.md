# NicheCrate - Base Mini App

A subscription box service for niche hobbyists built as a Base Mini App with Farcaster integration.

## Features

- 🎁 **Niche Curation Engine**: Discover unique products tailored to specific interests
- 📦 **Surprise & Delight Unboxing**: Thoughtfully packaged experiences
- 🤝 **Social Discovery & Gifting**: Share experiences and gift subscriptions via Farcaster
- ⚙️ **Hassle-Free Management**: Simple subscription management within Farcaster frames

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base Network
- **Wallet Integration**: MiniKit + OnchainKit
- **Social**: Farcaster Frames
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Getting Started

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd nichecrate
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Add your OnchainKit API key from [Coinbase Developer Platform](https://portal.cdp.coinbase.com/)

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main application page
│   ├── providers.tsx      # MiniKit and OnchainKit providers
│   └── globals.css        # Global styles
├── components/            # Reusable UI components
│   └── ui/               # Base UI components
├── lib/                  # Utilities and types
│   ├── types.ts          # TypeScript type definitions
│   └── utils.ts          # Helper functions
└── public/               # Static assets
```

## Key Components

- **FrameContainer**: Main container for Farcaster frame content
- **ProductCard**: Displays subscription box information
- **SubscriptionStatusBadge**: Shows current subscription status
- **ProfileAvatar**: User profile display
- **Button**: Reusable button component with variants

## Subscription Flow

1. **Discovery**: Users browse curated boxes by niche
2. **Selection**: Choose a subscription plan and niche
3. **Payment**: Connect wallet and confirm subscription
4. **Management**: Pause, resume, or cancel subscriptions
5. **Social**: Share unboxing experiences and gift to friends

## Design System

- **Colors**: Custom HSL color palette with accent and primary colors
- **Typography**: Responsive text scales with proper line heights
- **Spacing**: Consistent spacing system (sm: 8px, md: 16px, lg: 24px)
- **Animations**: Smooth transitions with fade-in and slide-up effects

## Development

- **TypeScript**: Strict type checking throughout
- **Error Handling**: Comprehensive error boundaries and loading states
- **Mobile-First**: Responsive design optimized for mobile devices
- **Accessibility**: ARIA labels and keyboard navigation support

## Deployment

The app is designed to be deployed on Vercel or similar platforms with automatic Base network integration.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
