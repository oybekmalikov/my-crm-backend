'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
	GraduationCap,
	Lock,
	ArrowLeft,
	AlertCircle,
	User,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/auth-context';

export default function SignInPage() {
	const [login, setLogin] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const { login: authLogin, isLoading } = useAuth();
	const router = useRouter();

	const handleSignIn = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');

		if (!login || !password) {
			setError('Please enter both username and password');
			return;
		}

		try {
			await authLogin(login, password);
		} catch (err: any) {
			const rawMsg =
				err?.data?.message || err?.message || 'Login failed. Please try again.';
			const errorMessage =
				typeof rawMsg === 'object'
					? rawMsg.en || rawMsg.uz || rawMsg.ru || JSON.stringify(rawMsg)
					: String(rawMsg);
			setError(errorMessage);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-b from-primary/5 to-background flex items-center justify-center p-4">
			<div className="w-full max-w-md">
				{/* Logo */}
				<Link href="/" className="flex items-center gap-2 justify-center mb-8">
					<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
						<GraduationCap className="h-6 w-6 text-primary-foreground" />
					</div>
					<span className="text-2xl font-bold">Studify</span>
				</Link>

				<Card>
					<CardHeader className="space-y-2 text-center">
						<CardTitle className="text-2xl">Welcome Back</CardTitle>
						<CardDescription>
							Sign in to your account to continue
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSignIn} className="space-y-4">
							{error && (
								<div className="bg-destructive/10 border border-destructive/20 rounded-md p-3 flex gap-2">
									<AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
									<p className="text-sm text-destructive">{error}</p>
								</div>
							)}

							<div className="space-y-2">
								<Label htmlFor="login">Username</Label>
								<div className="relative">
									<User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
									<Input
										id="login"
										type="text"
										placeholder="username"
										value={login}
										onChange={e => setLogin(e.target.value)}
										className="pl-10"
										disabled={isLoading}
										required
									/>
								</div>
							</div>

							<div className="space-y-2">
								<Label htmlFor="password">Password</Label>
								<div className="relative">
									<Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
									<Input
										id="password"
										type="password"
										placeholder="••••••••"
										value={password}
										onChange={e => setPassword(e.target.value)}
										className="pl-10"
										disabled={isLoading}
										required
									/>
								</div>
							</div>

							<Button
								type="submit"
								className="w-full bg-primary text-primary-foreground"
								disabled={isLoading}
							>
								{isLoading ? 'Signing in...' : 'Sign In'}
							</Button>
						</form>

						<div className="mt-6 pt-6 border-t space-y-4">
							<p className="text-sm text-muted-foreground text-center cursor-pointer text-blue-500">
								Forgot Password
							</p>
						</div>
					</CardContent>
				</Card>

				{/* Back to Home */}
				<div className="mt-6 flex justify-center">
					<Link
						href="/"
						className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
					>
						<ArrowLeft className="h-4 w-4" />
						Back to Home
					</Link>
				</div>
			</div>
		</div>
	);
}
