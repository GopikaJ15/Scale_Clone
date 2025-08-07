import React, { useEffect, useRef } from 'react';

interface GenerativeAIFeatureSectionProps {
  className?: string;
}

const GenerativeAIFeatureSection: React.FC<GenerativeAIFeatureSectionProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Animation variables
    let animationId: number;
    let time = 0;

    // Blob class for floating shapes
    class Blob {
      x: number;
      y: number;
      size: number;
      color: string;
      speedX: number;
      speedY: number;
      rotation: number;
      rotationSpeed: number;

      constructor() {
        const width = canvas ? canvas.offsetWidth : 0;
        const height = canvas ? canvas.offsetHeight : 0;
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = 60 + Math.random() * 80;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        
        // Random gradient colors
        const colors = [
          'rgba(255, 71, 87, 0.6)',   // Pink/Red
          'rgba(0, 229, 255, 0.6)',   // Cyan
          'rgba(147, 51, 234, 0.6)',  // Purple
          'rgba(34, 197, 94, 0.6)',   // Green
          'rgba(251, 146, 60, 0.6)',  // Orange
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        // Bounce off edges
        if (!canvas) return;
        if (this.x < -this.size) this.x = canvas.offsetWidth + this.size;
        if (this.x > canvas.offsetWidth + this.size) this.x = -this.size;
        if (this.y < -this.size) this.y = canvas.offsetHeight + this.size;
        if (this.y > canvas.offsetHeight + this.size) this.y = -this.size;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        // Create gradient
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size);
        gradient.addColorStop(0, this.color);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        
        // Create organic blob shape
        const points = 8;
        for (let i = 0; i < points; i++) {
          const angle = (i / points) * Math.PI * 2;
          const radius = this.size * (0.7 + 0.3 * Math.sin(time * 0.01 + i));
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    // Create blobs
    const blobs: Blob[] = [];
    for (let i = 0; i < 6; i++) {
      blobs.push(new Blob());
    }

    // Animation loop
    const animate = () => {
      time++;
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      
      // Update and draw blobs
      blobs.forEach(blob => {
        blob.update();
        blob.draw();
      });
      
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section className={`bg-black text-white py-20 lg:py-32 ${className}`}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="border border-gray-700 rounded-3xl p-12 lg:p-16 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Content */}
            <div className="space-y-8">
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-light leading-tight">
                Scale's Generative AI Data Engine combines automation and human intelligence to rapidly generate training data tailored to your specific AI goals and data needs.
              </h2>
            </div>

            {/* Right Visualization */}
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl overflow-hidden h-96 relative">
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 w-full h-full"
                  style={{ width: '100%', height: '100%' }}
                />
                
                {/* Overlay gradients for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/10 pointer-events-none"></div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default GenerativeAIFeatureSection;