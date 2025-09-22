'use client';

import { useMiniKit } from '@coinbase/minikit';
import { useEffect, useState } from 'react';
import { FrameContainer } from '../components/ui/FrameContainer';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ProfileAvatar } from '../components/ui/ProfileAvatar';
import { SubscriptionStatusBadge } from '../components/ui/SubscriptionStatusBadge';
import { ProductCard } from '../components/ui/ProductCard';
import { Package, Gift, Settings, Star } from 'lucide-react';

interface NicheBox {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  niche: string;
  rating: number;
}

const SAMPLE_BOXES: NicheBox[] = [
  {
    id: '1',
    name: 'Pet Lover\'s Delight',
    description: 'Curated items for your furry friends including toys, treats, and care products',
    price: 35,
    imageUrl: '/pet-box.jpg',
    niche: 'pets',
    rating: 4.8
  },
  {
    id: '2',
    name: 'Artisan Coffee Explorer',
    description: 'Discover rare coffee beans and brewing accessories from around the world',
    price: 45,
    imageUrl: '/coffee-box.jpg',
    niche: 'coffee',
    rating: 4.9
  },
  {
    id: '3',
    name: 'Mindful Wellness Kit',
    description: 'Self-care essentials including aromatherapy, teas, and wellness tools',
    price: 40,
    imageUrl: '/wellness-box.jpg',
    niche: 'wellness',
    rating: 4.7
  }
];

export default function HomePage() {
  const { user, context } = useMiniKit();
  const [selectedBox, setSelectedBox] = useState<NicheBox | null>(null);
  const [subscriptionStatus, setSubscriptionStatus] = useState<'none' | 'active' | 'paused'>('none');
  const [isLoading, setIsLoading] = useState(false);

  const displayName = context?.user?.displayName || user?.displayName || 'Friend';
  const avatar = context?.user?.pfpUrl || user?.pfpUrl;

  const handleSubscribe = async (box: NicheBox) => {
    setIsLoading(true);
    try {
      // Simulate subscription process
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubscriptionStatus('active');
      setSelectedBox(box);
    } catch (error) {
      console.error('Subscription failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleManageSubscription = () => {
    // Navigate to subscription management
    console.log('Managing subscription...');
  };

  const handleGiftSubscription = () => {
    // Navigate to gift flow
    console.log('Gifting subscription...');
  };

  return (
    <FrameContainer>
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-3">
            <Package className="w-8 h-8 text-accent" />
            <h1 className="text-3xl font-bold text-text-primary">NicheCrate</h1>
          </div>
          <p className="text-base text-text-secondary leading-relaxed">
            Discover curated delights for your passions, delivered with surprise
          </p>
        </div>

        {/* User Profile Section */}
        {(user || context?.user) && (
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <ProfileAvatar 
                src={avatar} 
                alt={displayName}
                size="large"
              />
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-text-primary">
                  Welcome back, {displayName}!
                </h3>
                {subscriptionStatus !== 'none' && (
                  <div className="flex items-center space-x-2 mt-1">
                    <SubscriptionStatusBadge status={subscriptionStatus} />
                    {selectedBox && (
                      <span className="text-sm text-text-secondary">
                        {selectedBox.name}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </Card>
        )}

        {/* Subscription Management */}
        {subscriptionStatus === 'active' && selectedBox && (
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-text-primary">Your Subscription</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={handleManageSubscription}
              >
                <Settings className="w-4 h-4 mr-2" />
                Manage
              </Button>
            </div>
            
            <ProductCard
              name={selectedBox.name}
              description={selectedBox.description}
              price={selectedBox.price}
              imageUrl={selectedBox.imageUrl}
              rating={selectedBox.rating}
            />

            <div className="flex space-x-3">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={handleGiftSubscription}
              >
                <Gift className="w-4 h-4 mr-2" />
                Gift to Friend
              </Button>
            </div>
          </Card>
        )}

        {/* Available Boxes */}
        {subscriptionStatus === 'none' && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-text-primary text-center">
              Choose Your Niche
            </h2>
            
            <div className="grid gap-4">
              {SAMPLE_BOXES.map((box) => (
                <Card key={box.id} className="p-4 space-y-4">
                  <ProductCard
                    name={box.name}
                    description={box.description}
                    price={box.price}
                    imageUrl={box.imageUrl}
                    rating={box.rating}
                  />
                  
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => handleSubscribe(box)}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Processing...' : `Subscribe for $${box.price}/month`}
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Features Section */}
        <Card className="p-6 space-y-4">
          <h3 className="text-xl font-semibold text-text-primary text-center">
            Why NicheCrate?
          </h3>
          
          <div className="grid gap-4">
            <div className="flex items-start space-x-3">
              <Star className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-text-primary">Curated Excellence</h4>
                <p className="text-sm text-text-secondary">
                  Hand-picked items from trusted suppliers in your niche
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Package className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-text-primary">Surprise & Delight</h4>
                <p className="text-sm text-text-secondary">
                  Thoughtfully packaged with personalized touches
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Gift className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-text-primary">Social Discovery</h4>
                <p className="text-sm text-text-secondary">
                  Share unboxing experiences and discover through friends
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        {subscriptionStatus === 'none' && !user && !context?.user && (
          <div className="text-center space-y-4">
            <Button variant="primary" size="lg" className="w-full">
              Get Started
            </Button>
            <p className="text-sm text-text-secondary">
              Connect your wallet to begin your curated journey
            </p>
          </div>
        )}
      </div>
    </FrameContainer>
  );
}
