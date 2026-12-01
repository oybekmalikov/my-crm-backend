'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { GraduationCap, Menu, X, LogOut, Home } from 'lucide-react';
import { useAuth } from '@/lib/auth/auth-context';
import { useState } from 'react';

interface HeaderProps {
	mobileMenuOpen: boolean;
	setMobileMenuOpen: (open: boolean) => void;
}

export function Header({ mobileMenuOpen, setMobileMenuOpen }: HeaderProps) {
	const { user, isAuthenticated, logout, isLoading } = useAuth();
	const router = useRouter();
	const [isLoggingOut, setIsLoggingOut] = useState(false);

	const handleLogout = async () => {
		setIsLoggingOut(true);
		try {
			await logout();
			router.push('/');
		} catch (error) {
			console.error('Logout error:', error);
		} finally {
			setIsLoggingOut(false);
		}
	};

	const getRoleRedirectUrl = () => {
		if (!user) return '/dashboard';
		switch (user.role) {
			case 'ADMIN':
			case 'SUPERADMIN':
			case 'STAFF':
				return '/admin';
			case 'TEACHER':
				return '/teacher';
			case 'STUDENT':
				return '/student';
			case 'PARENT':
				return '/parent';
			default:
				return '/dashboard';
		}
	};

	useEffect(() => {
		if (
			isAuthenticated &&
			user &&
			!isLoading &&
			typeof window !== 'undefined'
		) {
			const path = window.location.pathname;
			if (path === '/') {
				router.push(getRoleRedirectUrl());
			}
		}
	}, [isAuthenticated, user, isLoading, router]);

	return (
		<nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-16">
					{/* Logo */}
					<Link href="/" className="flex items-center gap-2">
						<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
							<GraduationCap className="h-5 w-5 text-primary-foreground" />
						</div>
						<span className="text-xl font-bold hidden sm:inline">Studify</span>
					</Link>

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center gap-6">
						<a
							href="#courses"
							className="text-sm font-medium text-muted-foreground hover:text-foreground"
						>
							Courses
						</a>
						<a
							href="#about"
							className="text-sm font-medium text-muted-foreground hover:text-foreground"
						>
							About Us
						</a>
						<a
							href="#testimonials"
							className="text-sm font-medium text-muted-foreground hover:text-foreground"
						>
							Reviews
						</a>
						<a
							href="#contact"
							className="text-sm font-medium text-muted-foreground hover:text-foreground"
						>
							Contact
						</a>
					</div>

					{/* Right Side Actions */}
					<div className="hidden md:flex items-center gap-3">
						{isAuthenticated && user ? (
							<>
								<span className="text-sm text-muted-foreground">
									{user.login}
								</span>
								<Button variant="outline" size="sm" asChild>
									<Link href={getRoleRedirectUrl()}>
										<Home className="h-4 w-4 mr-2" />
										Dashboard
									</Link>
								</Button>
								<Button
									variant="outline"
									size="sm"
									onClick={handleLogout}
									disabled={isLoggingOut}
								>
									<LogOut className="h-4 w-4 mr-2" />
									{isLoggingOut ? 'Logging out...' : 'Logout'}
								</Button>
							</>
						) : (
							<>
								<Button variant="outline" asChild>
									<Link href="/sign-in">Sign In</Link>
								</Button>
							</>
						)}
					</div>

					{/* Mobile Menu Toggle */}
					<button
						className="md:hidden"
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
					>
						{mobileMenuOpen ? (
							<X className="h-6 w-6" />
						) : (
							<Menu className="h-6 w-6" />
						)}
					</button>
				</div>
			</div>

			{/* Mobile Menu */}
			{mobileMenuOpen && (
				<div className="md:hidden border-t bg-card">
					<div className="px-4 py-3 space-y-3">
						<a href="#courses" className="block text-sm font-medium">
							Courses
						</a>
						<a href="#about" className="block text-sm font-medium">
							About Us
						</a>
						<a href="#testimonials" className="block text-sm font-medium">
							Reviews
						</a>
						<a href="#contact" className="block text-sm font-medium">
							Contact
						</a>
						<hr />
						{isAuthenticated && user ? (
							<>
								<div className="text-sm text-muted-foreground px-2 py-2">
									{user.login} ({user.role})
								</div>
								<Button variant="outline" className="w-full" asChild>
									<Link href={getRoleRedirectUrl()}>
										<Home className="h-4 w-4 mr-2" />
										Dashboard
									</Link>
								</Button>
								<Button
									variant="outline"
									className="w-full"
									onClick={handleLogout}
									disabled={isLoggingOut}
								>
									<LogOut className="h-4 w-4 mr-2" />
									{isLoggingOut ? 'Logging out...' : 'Logout'}
								</Button>
							</>
						) : (
							<>
								<Button variant="outline" className="w-full" asChild>
									<Link href="/sign-in">Sign In</Link>
								</Button>
							</>
						)}
					</div>
				</div>
			)}
		</nav>
	);
}
