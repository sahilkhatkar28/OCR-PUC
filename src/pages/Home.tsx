import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

/**
 * Home/Dashboard Page Component
 */
export default function Home() {
  const [count, setCount] = useState<number>(0);

  /**
   * Handles the increment counter action
   */
  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  /**
   * Handles the reset counter action
   */
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your OCR Application
        </p>
      </div>

      <div className="flex flex-col space-y-8">
        {/* Cards Grid */}
        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature Card 1 */}
            <Card className="transition-all duration-200 hover:scale-105 hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-800">
              <CardHeader>
                <CardTitle>Lightning Fast</CardTitle>
                <CardDescription>
                  Powered by Vite for instant hot module replacement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Experience blazing fast development with Vite's optimized build tooling and
                  instant server start.
                </p>
              </CardContent>
            </Card>

            {/* Feature Card 2 */}
            <Card className="transition-all duration-200 hover:scale-105 hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-800">
              <CardHeader>
                <CardTitle>Type Safe</CardTitle>
                <CardDescription>Full TypeScript support out of the box</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Catch errors early with strict TypeScript configuration and comprehensive type
                  checking.
                </p>
              </CardContent>
            </Card>

            {/* Feature Card 3 */}
            <Card className="transition-all duration-200 hover:scale-105 hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-800">
              <CardHeader>
                <CardTitle>Beautiful UI</CardTitle>
                <CardDescription>Styled with Tailwind CSS v4</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Create stunning interfaces with Tailwind's utility-first approach and new color
                  system.
                </p>
              </CardContent>
            </Card>
        </div>

        {/* Interactive Demo Card */}
        <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Interactive Counter Demo</CardTitle>
              <CardDescription>Click the buttons to see shadcn/ui in action</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-center">
                <div
                  className="text-6xl font-bold text-primary"
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {count}
                </div>
              </div>
              <p className="text-center text-sm text-muted-foreground">
                Current count: {count === 0 ? 'Zero' : count}
              </p>
            </CardContent>
            <CardFooter className="flex gap-3">
              <Button onClick={handleIncrement} className="flex-1" aria-label="Increment counter">
                Increment
              </Button>
              <Button
                onClick={handleReset}
                variant="outline"
                className="flex-1"
                disabled={count === 0}
                aria-label="Reset counter"
              >
                Reset
              </Button>
            </CardFooter>
        </Card>

        {/* Technologies Section */}
        <section className="w-full max-w-3xl">
            <Card>
              <CardHeader>
                <CardTitle>Tech Stack</CardTitle>
                <CardDescription>Modern tools for modern development</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span>
                    <span>React 19</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span>
                    <span>TypeScript</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span>
                    <span>Vite</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span>
                    <span>Tailwind CSS v4</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span>
                    <span>shadcn/ui</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span>
                    <span>ESLint + Prettier</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
        </section>
      </div>
    </div>
  );
}
