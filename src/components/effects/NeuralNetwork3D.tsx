'use client';

import { useEffect, useRef, useCallback } from 'react';

interface NeuralNetwork3DProps {
  isConnecting?: boolean;
  className?: string;
}

interface Connection {
  x: number;
  y: number;
  z: number;
  size: number;
  screen: {
    x?: number;
    y?: number;
    z?: number;
    scale?: number;
    color?: string;
    lastX?: number;
    lastY?: number;
  };
  links: Connection[];
  probabilities: number[];
  isEnd: boolean;
  glowSpeed: number;
  step: () => void;
  draw: (ctx: CanvasRenderingContext2D) => void;
  setScreen: () => void;
  link: () => void;
}

interface DataParticle {
  x: number;
  y: number;
  z: number;
  size: number;
  screen: {
    x?: number;
    y?: number;
    z?: number;
    scale?: number;
    color?: string;
    lastX?: number;
    lastY?: number;
  };
  connection: Connection;
  nextConnection: Connection;
  glowSpeed: number;
  speed: number;
  proportion: number;
  ox: number;
  oy: number;
  oz: number;
  os: number;
  nx: number;
  ny: number;
  nz: number;
  ns: number;
  dx: number;
  dy: number;
  dz: number;
  ds: number;
  ended?: number;
  step: () => void;
  draw: (ctx: CanvasRenderingContext2D) => void;
  setScreen: () => void;
  setConnection: (connection: Connection) => void;
  reset: () => void;
}

export function NeuralNetwork3D({ isConnecting = false, className = '' }: NeuralNetwork3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const networkRef = useRef<{
    connections: Connection[];
    data: DataParticle[];
    all: (Connection | DataParticle)[];
    tick: number;
    opts: any;
    sinX: number;
    sinY: number;
    cosX: number;
    cosY: number;
    createData: (connection: Connection) => DataParticle;
  }>();

  const initNetwork = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width = window.innerWidth;
    const h = canvas.height = window.innerHeight;

    const opts = {
      range: 300, // Increased from 180 for wider spread
      baseConnections: 4, // More connections
      addedConnections: 6, // More connections
      baseSize: 8, // Larger nodes
      minSize: 2,
      dataToConnectionSize: 0.6, // More visible data particles
      sizeMultiplier: 0.8,
      allowedDist: 50, // More space between nodes
      baseDist: 50, // Longer connections
      addedDist: 40,
      connectionAttempts: 150,
      dataToConnections: 2, // More data particles
      baseSpeed: isConnecting ? 0.08 : 0.04,
      addedSpeed: isConnecting ? 0.1 : 0.05,
      baseGlowSpeed: 0.6,
      addedGlowSpeed: 0.6,
      rotVelX: 0.004,
      rotVelY: 0.003,
      repaintColor: 'rgba(0, 0, 0, 0.05)', // More transparent background
      connectionColor: 'hsla(220,80%,light%,alp)', // Brighter connections
      rootColor: 'hsla(220,90%,light%,alp)', // Brighter root
      endColor: 'hsla(200,70%,light%,alp)', // Brighter end nodes
      dataColor: 'hsla(45,100%,light%,alp)',
      wireframeWidth: isConnecting ? 0.8 : 0.4, // Thicker lines
      wireframeColor: isConnecting ? 'rgba(59, 130, 246, 0.9)' : 'rgba(59, 130, 246, 0.6)', // More visible
      depth: 200, // Closer to camera
      focalLength: 300, // Better perspective
      vanishPoint: {
        x: w / 2,
        y: h / 2
      }
    };

    const squareRange = opts.range * opts.range;
    const squareAllowed = opts.allowedDist * opts.allowedDist;
    const mostDistant = opts.depth + opts.range;
    const Tau = Math.PI * 2;
    
    // Make mostDistant available to nested functions
    (window as any).__mostDistant = mostDistant;

    const connections: Connection[] = [];
    const data: DataParticle[] = [];
    const all: (Connection | DataParticle)[] = [];
    const toDevelop: Connection[] = [];

    function squareDist(a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }) {
      const x = b.x - a.x;
      const y = b.y - a.y;
      const z = b.z - a.z;
      return x * x + y * y + z * z;
    }

    function createConnection(x: number, y: number, z: number, size: number): Connection {
      const connection: Connection = {
        x,
        y,
        z,
        size,
        screen: {},
        links: [],
        probabilities: [],
        isEnd: false,
        glowSpeed: opts.baseGlowSpeed + opts.addedGlowSpeed * Math.random(),
        step: function() {
          this.setScreen();
          this.screen.color = (this.isEnd ? opts.endColor : opts.connectionColor)
            .replace('light', String(30 + ((networkRef.current!.tick * this.glowSpeed) % 30)))
            .replace('alp', String(0.2 + (1 - (this.screen.z || 0) / mostDistant) * 0.8));
        },
        draw: function(ctx: CanvasRenderingContext2D) {
          const radius = Math.abs((this.screen.scale || 1) * this.size);
          if (radius > 0 && radius < 1000) { // Only draw if radius is valid
            ctx.fillStyle = this.screen.color || '';
            ctx.beginPath();
            ctx.arc(this.screen.x || 0, this.screen.y || 0, radius, 0, Tau);
            ctx.fill();
          }
        },
        setScreen: function() {
          let x = this.x;
          let y = this.y;
          let z = this.z;

          const Y = y;
          y = y * networkRef.current!.cosX - z * networkRef.current!.sinX;
          z = z * networkRef.current!.cosX + Y * networkRef.current!.sinX;

          const Z = z;
          z = z * networkRef.current!.cosY - x * networkRef.current!.sinY;
          x = x * networkRef.current!.cosY + Z * networkRef.current!.sinY;

          this.screen.z = z;
          z += opts.depth;

          // Prevent division by zero and ensure positive scale
          if (z > 0.1) {
            this.screen.scale = opts.focalLength / z;
          } else {
            this.screen.scale = 0; // Don't render if too close
          }
          
          this.screen.x = opts.vanishPoint.x + x * this.screen.scale;
          this.screen.y = opts.vanishPoint.y + y * this.screen.scale;
        },
        link: function() {
          if (this.size < opts.minSize) {
            return this.isEnd = true;
          }

          const links: { x: number; y: number; z: number }[] = [];
          const connectionsNum = Math.floor(opts.baseConnections + Math.random() * opts.addedConnections);
          let attempt = opts.connectionAttempts;

          while (links.length < connectionsNum && --attempt > 0) {
            const alpha = Math.random() * Math.PI;
            const beta = Math.random() * Tau;
            const len = opts.baseDist + opts.addedDist * Math.random();

            const cosA = Math.cos(alpha);
            const sinA = Math.sin(alpha);
            const cosB = Math.cos(beta);
            const sinB = Math.sin(beta);

            const pos = {
              x: this.x + len * cosA * sinB,
              y: this.y + len * sinA * sinB,
              z: this.z + len * cosB
            };

            if (pos.x * pos.x + pos.y * pos.y + pos.z * pos.z < squareRange) {
              let passedExisting = true;
              let passedBuffered = true;

              for (let i = 0; i < connections.length; ++i) {
                if (squareDist(pos, connections[i]) < squareAllowed) {
                  passedExisting = false;
                  break;
                }
              }

              if (passedExisting) {
                for (let i = 0; i < links.length; ++i) {
                  if (squareDist(pos, links[i]) < squareAllowed) {
                    passedBuffered = false;
                    break;
                  }
                }
              }

              if (passedExisting && passedBuffered) {
                links.push({ x: pos.x, y: pos.y, z: pos.z });
              }
            }
          }

          if (links.length === 0) {
            this.isEnd = true;
          } else {
            for (let i = 0; i < links.length; ++i) {
              const pos = links[i];
              const newConnection = createConnection(pos.x, pos.y, pos.z, this.size * opts.sizeMultiplier);
              this.links[i] = newConnection;
              all.push(newConnection);
              connections.push(newConnection);
            }
            for (let i = 0; i < this.links.length; ++i) {
              toDevelop.push(this.links[i]);
            }
          }
        }
      };

      return connection;
    }


    // Initialize root connection
    const rootConnection = createConnection(0, 0, 0, opts.baseSize);
    rootConnection.step = function() {
      this.setScreen();
      this.screen.color = opts.rootColor
        .replace('light', String(30 + ((networkRef.current!.tick * this.glowSpeed) % 30)))
        .replace('alp', String((1 - (this.screen.z || 0) / mostDistant) * 0.8));
    };

    connections.push(rootConnection);
    all.push(rootConnection);
    rootConnection.link();

    while (toDevelop.length > 0) {
      toDevelop[0].link();
      toDevelop.shift();
    }

    function createDataForNetwork(connection: Connection): DataParticle {
      const dataParticle: DataParticle = {
        x: 0,
        y: 0,
        z: 0,
        size: 0,
        screen: {},
        connection,
        nextConnection: connection,
        glowSpeed: opts.baseGlowSpeed + opts.addedGlowSpeed * Math.random(),
        speed: opts.baseSpeed + opts.addedSpeed * Math.random(),
        proportion: 0,
        ox: 0,
        oy: 0,
        oz: 0,
        os: 0,
        nx: 0,
        ny: 0,
        nz: 0,
        ns: 0,
        dx: 0,
        dy: 0,
        dz: 0,
        ds: 0,
        step: function() {
          this.proportion += this.speed;

          if (this.proportion < 1) {
            this.x = this.ox + this.dx * this.proportion;
            this.y = this.oy + this.dy * this.proportion;
            this.z = this.oz + this.dz * this.proportion;
            this.size = (this.os + this.ds * this.proportion) * opts.dataToConnectionSize;
          } else {
            this.setConnection(this.nextConnection);
          }

          this.screen.lastX = this.screen.x;
          this.screen.lastY = this.screen.y;
          this.setScreen();
          this.screen.color = opts.dataColor
            .replace('light', String(40 + ((networkRef.current!.tick * this.glowSpeed) % 50)))
            .replace('alp', String(0.2 + (1 - (this.screen.z || 0) / mostDistant) * 0.6));
        },
        draw: function(ctx: CanvasRenderingContext2D) {
          if (this.ended) {
            return --this.ended;
          }

          const lineWidth = Math.abs(this.size * (this.screen.scale || 1));
          if (lineWidth > 0 && lineWidth < 100) { // Only draw if line width is valid
            ctx.beginPath();
            ctx.strokeStyle = this.screen.color || '';
            ctx.lineWidth = lineWidth;
            ctx.moveTo(this.screen.lastX || 0, this.screen.lastY || 0);
            ctx.lineTo(this.screen.x || 0, this.screen.y || 0);
            ctx.stroke();
          }
        },
        setScreen: function() {
          let x = this.x;
          let y = this.y;
          let z = this.z;

          const Y = y;
          y = y * networkRef.current!.cosX - z * networkRef.current!.sinX;
          z = z * networkRef.current!.cosX + Y * networkRef.current!.sinX;

          const Z = z;
          z = z * networkRef.current!.cosY - x * networkRef.current!.sinY;
          x = x * networkRef.current!.cosY + Z * networkRef.current!.sinY;

          this.screen.z = z;
          z += opts.depth;

          // Prevent division by zero and ensure positive scale
          if (z > 0.1) {
            this.screen.scale = opts.focalLength / z;
          } else {
            this.screen.scale = 0; // Don't render if too close
          }
          
          this.screen.x = opts.vanishPoint.x + x * this.screen.scale;
          this.screen.y = opts.vanishPoint.y + y * this.screen.scale;
        },
        setConnection: function(connection: Connection) {
          if (connection.isEnd) {
            this.reset();
          } else {
            this.connection = connection;
            this.nextConnection = connection.links[Math.floor(connection.links.length * Math.random())];

            this.ox = connection.x;
            this.oy = connection.y;
            this.oz = connection.z;
            this.os = connection.size;

            this.nx = this.nextConnection.x;
            this.ny = this.nextConnection.y;
            this.nz = this.nextConnection.z;
            this.ns = this.nextConnection.size;

            this.dx = this.nx - this.ox;
            this.dy = this.ny - this.oy;
            this.dz = this.nz - this.oz;
            this.ds = this.ns - this.os;

            this.proportion = 0;
          }
        },
        reset: function() {
          this.setConnection(connections[0]);
          this.ended = 2;
        }
      };

      dataParticle.setConnection(connection);
      return dataParticle;
    }

    networkRef.current = {
      connections,
      data,
      all,
      tick: 0,
      opts,
      sinX: 0,
      sinY: 0,
      cosX: 1,
      cosY: 1,
      createData: createDataForNetwork
    };

  }, [isConnecting]);

  const animate = useCallback(function animateFrame() {
    const canvas = canvasRef.current;
    const network = networkRef.current;
    if (!canvas || !network) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = network.opts.repaintColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ++network.tick;

    const rotX = network.tick * network.opts.rotVelX;
    const rotY = network.tick * network.opts.rotVelY;

    network.cosX = Math.cos(rotX);
    network.sinX = Math.sin(rotX);
    network.cosY = Math.cos(rotY);
    network.sinY = Math.sin(rotY);

    // Add more data particles when connecting
    const maxData = network.connections.length * network.opts.dataToConnections * (isConnecting ? 2 : 1);
    if (network.data.length < maxData) {
      const datum = network.createData(network.connections[0]);
      network.data.push(datum);
      network.all.push(datum);
    }
    

    ctx.globalCompositeOperation = 'lighter';
    ctx.beginPath();
    ctx.lineWidth = network.opts.wireframeWidth;
    ctx.strokeStyle = network.opts.wireframeColor;
    
    // Step all items and draw connections for nodes
    network.all.forEach(item => {
      item.step();
      if ('links' in item && item.links) {
        for (let i = 0; i < item.links.length; ++i) {
          const fromX = item.screen.x || 0;
          const fromY = item.screen.y || 0;
          const toX = item.links[i].screen.x || 0;
          const toY = item.links[i].screen.y || 0;
          
          // Only draw valid connections
          if (isFinite(fromX) && isFinite(fromY) && isFinite(toX) && isFinite(toY)) {
            ctx.moveTo(fromX, fromY);
            ctx.lineTo(toX, toY);
          }
        }
      }
    });
    
    ctx.stroke();

    ctx.globalCompositeOperation = 'source-over';
    network.all.sort((a, b) => (b.screen.z || 0) - (a.screen.z || 0));
    network.all.forEach(item => item.draw(ctx));

    animationRef.current = requestAnimationFrame(animateFrame);
  }, [isConnecting]);

  useEffect(() => {
    initNetwork();
    animate();

    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas && networkRef.current) {
        networkRef.current.opts.vanishPoint.x = (canvas.width = window.innerWidth) / 2;
        networkRef.current.opts.vanishPoint.y = (canvas.height = window.innerHeight) / 2;
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [initNetwork, animate]);

  useEffect(() => {
    // Reinitialize when isConnecting changes
    initNetwork();
  }, [isConnecting, initNetwork]);

  return (
    <canvas 
      ref={canvasRef}
      className={`absolute inset-0 ${className}`}
      style={{ background: 'transparent' }}
    />
  );
}