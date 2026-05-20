import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';

const LiveTicker: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const pairs = [
      { name: 'EUR/USD', price: '1.0842', change: '+0.12%' },
      { name: 'GBP/USD', price: '1.2654', change: '-0.05%' },
      { name: 'USD/JPY', price: '148.21', change: '+0.45%' },
      { name: 'AUD/USD', price: '0.6542', change: '-0.21%' },
      { name: 'BTC/USD', price: '64,241.00', change: '+2.10%' },
      { name: 'XAU/USD', price: '2,034.50', change: '+0.15%' },
      { name: 'ETH/USD', price: '3,421.20', change: '+1.80%' },
    ];

    class TickerScene extends Phaser.Scene {
      tickerItems: Phaser.GameObjects.Container[] = [];
      scrollSpeed = 1;

      constructor() {
        super('TickerScene');
      }

      preload() {}

      create() {
        let currentX = 50;
        const spacing = 200;

        // Create three copies of pairs for seamless looping
        const extendedPairs = [...pairs, ...pairs, ...pairs];

        extendedPairs.forEach((pair, i) => {
          const container = this.add.container(currentX, 25);

          const nameText = this.add.text(0, 0, pair.name, {
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 'bold',
            color: '#ffffff'
          });

          const priceText = this.add.text(70, 0, pair.price, {
            fontFamily: 'monospace',
            fontSize: '14px',
            color: '#fbbf24'
          });

          const isPositive = pair.change.startsWith('+');
          const changeText = this.add.text(140, 0, pair.change, {
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            color: isPositive ? '#10b981' : '#ef4444'
          });

          container.add([nameText, priceText, changeText]);
          this.tickerItems.push(container);
          currentX += spacing;
        });
      }

      update() {
        this.tickerItems.forEach((item) => {
          item.x -= this.scrollSpeed;

          // Wrap logic
          if (item.x < -200) {
            // Find the furthest right item
            let maxX = 0;
            this.tickerItems.forEach(other => {
              if (other.x > maxX) maxX = other.x;
            });
            item.x = maxX + 200;
          }
        });
      }
    }

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: '100%',
      height: 50,
      parent: containerRef.current,
      backgroundColor: 'transparent',
      transparent: true,
      scene: TickerScene,
      physics: { default: 'arcade' },
    };

    gameRef.current = new Phaser.Game(config);

    const handleResize = () => {
      if (gameRef.current && containerRef.current) {
        gameRef.current.scale.resize(containerRef.current.clientWidth, 50);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      gameRef.current?.destroy(true);
    };
  }, []);

  return <div ref={containerRef} className="w-full h-[50px] opacity-80" />;
};

export default LiveTicker;