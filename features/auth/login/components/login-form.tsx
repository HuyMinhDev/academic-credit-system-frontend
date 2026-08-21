'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Eye, EyeOff, User as UserIcon, Lock, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ROUTES } from '@/constants';
import { loginSchema, type LoginFormData } from '../schemas';
import { useLogin } from '@/hooks/use-login';
import Image from 'next/image';
import { icons } from '@/shared/assets';
import { notification } from 'antd';

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);

  const loginMutation = useLogin({
    onSuccess: () => {
      notification.success({
        title: 'Đăng nhập thành công',
        placement: 'topRight',
      });
      router.push(ROUTES.DASHBOARD);
    },
    onError: () => {
      toast.error('Invalid username or password. Please try again.');
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-sidebar-active relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-white" />
          <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-white" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border-4 border-white" />
        </div>

        <div className="relative z-10 flex flex-col justify-center items-center w-full px-12 text-white">
          <div className="mb-8 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Zap className="w-7 h-7" />
            </div>
            <span className="text-3xl font-bold">Abc Edu Apps</span>
          </div>
          <h1 className="text-4xl font-bold mb-4 text-center">
            Welcome to the Future of
            <br />
            Mini Applications
          </h1>
          <p className="text-white/80 text-center max-w-md">
            Streamline your workflow with our powerful and intuitive platform. Built for modern
            teams.
          </p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center px-8 py-12 bg-background">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-10 h-10 rounded-xl bg-sidebar-active flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-sidebar-active">Abc Edu Apps</span>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Sign in</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Enter your credentials to access your account
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Username Field */}
            <div className="space-y-2">
              <Label htmlFor="username" required>
                Username
              </Label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-8 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              </div>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                className="pl-11 h-12"
                error={errors.email?.message}
                {...register('email')}
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" required>
                  Password
                </Label>
                <button
                  type="button"
                  className="text-sm cursor-pointer text-sidebar-active hover:text-[#2d66d4] font-medium transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-6 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute cursor-pointer right-3 top-6 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                className="pl-11 pr-11 h-12 border-red-100"
                error={errors.password?.message}
                {...register('password')}
              />
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                className="w-4 h-4 rounded border-input accent-sidebar-active cursor-pointer"
              />
              <Label htmlFor="remember" className="text-sm font-normal cursor-pointer">
                Remember me
              </Label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="cursor-pointer w-full h-12 bg-sidebar-active hover:bg-sidebar-active text-white font-semibold shadow-lg shadow-sidebar-active/20"
              isLoading={loginMutation.isPending}
            >
              Sign in
            </Button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <Button type="button" variant="outline" className="h-11 cursor-pointer">
                <Image
                  width={24}
                  height={24}
                  src={icons.iconGoogle}
                  alt="iconGoogle"
                  className="object-cover cursor-pointer"
                  priority
                />
                <span className="ml-2">Google</span>
              </Button>
              <Button type="button" variant="outline" className="h-11 cursor-pointer">
                <Image
                  width={24}
                  height={24}
                  src={icons.iconZalo}
                  alt="iconGoogle"
                  className="object-cover cursor-pointer"
                  priority
                />
                <span className="ml-2">Zalo</span>
              </Button>
            </div>

            {/* Sign Up Link */}
            <p className="text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{' '}
              <button
                type="button"
                className="text-sidebar-active cursor-pointer hover:text-[#2d66d4] font-semibold transition-colors"
              >
                Sign up
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}