'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import {
  Eye,
  EyeOff,
  User as UserIcon,
  Lock,
  ShieldCheck,
  Blocks,
  Zap,
  BadgeCheck,
  Award,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ROUTES } from '@/constants';
import { loginSchema, type LoginFormData } from '../schemas';
import { useLogin } from '@/hooks/use-login';
import Image from 'next/image';
import { icons } from '@/shared/assets';
import { notification } from 'antd';
import { useI18n } from '@/hooks/useI18n';
import Link from 'next/link';

export function LoginForm() {
  const router = useRouter();
  const { t } = useI18n();
  const [showPassword, setShowPassword] = React.useState(false);

  const loginMutation = useLogin({
    onSuccess: () => {
      notification.success({
        title: t('auth:loginSuccess'),
        placement: 'topRight',
      });
      router.push(ROUTES.DASHBOARD);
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

  const highlights = [
    { icon: ShieldCheck, text: 'Tamper-proof credentials' },
    { icon: Blocks, text: 'Verified on blockchain' },
    { icon: Zap, text: 'Instant verification' },
    { icon: Award, text: 'Globally recognized' },
  ];

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left Panel - Blockchain Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-sidebar-active via-blue-700 to-indigo-900 relative overflow-hidden">
        {/* Decorative grid background */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Floating decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-white/5 blur-2xl" />
          <div className="absolute bottom-32 right-20 w-96 h-96 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="absolute top-1/3 right-1/4 h-32 w-32 rounded-2xl border border-white/20 rotate-12 backdrop-blur-sm" />
          <div className="absolute bottom-1/4 left-1/3 h-20 w-20 rounded-full border-2 border-white/20" />
        </div>

        {/* Chain links decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <svg className="absolute top-10 right-10 w-32 h-32" viewBox="0 0 100 100" fill="none">
            <path
              d="M10 50 L40 50 M60 50 L90 50"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="50" cy="50" r="8" stroke="white" strokeWidth="3" fill="none" />
            <circle cx="30" cy="50" r="6" stroke="white" strokeWidth="3" fill="none" />
            <circle cx="70" cy="50" r="6" stroke="white" strokeWidth="3" fill="none" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col justify-between w-full p-12 text-white">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <BadgeCheck className="w-7 h-7" />
            </div>
            <div className="flex flex-col">
              <Link href="/" className="text-2xl font-bold tracking-tight">{t('auth:brandName')}</Link>
              <span className="text-xs text-white/70 font-medium">
                {t('auth:brandTagline')}
              </span>
            </div>
          </div>

          {/* Hero content */}
          <div className="space-y-6 max-w-lg">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1.5 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
              </span>
              <span>Trusted blockchain network</span>
            </div>

            <h1 className="text-4xl xl:text-5xl font-bold leading-tight">
              {t('auth:heroTitle')}
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-200 to-purple-200 bg-clip-text text-transparent">
                {t('auth:heroTitleHighlight')}
              </span>
            </h1>

            <p className="text-white/80 text-base leading-relaxed">
              {t('auth:heroDescription')}
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-2.5 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 px-3 py-2.5"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center gap-6 text-xs text-white/60">
            <div className="flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5" />
              <span>End-to-end encrypted</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>SOC 2 compliant</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 sm:px-8 py-12 bg-gradient-to-b from-background to-muted/30">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 justify-center">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sidebar-active to-indigo-700 flex items-center justify-center">
              <BadgeCheck className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-sidebar-active">
                {t('auth:brandName')}
              </span>
              <span className="text-xs text-muted-foreground">{t('auth:brandTagline')}</span>
            </div>
          </div>

          {/* Header */}
          <div className="text-center lg:text-left space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-sidebar-active/10 text-sidebar-active px-3 py-1 text-xs font-medium lg:hidden">
              <BadgeCheck className="h-3.5 w-3.5" />
              <span>Blockchain Certificate Platform</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              {t('auth:signInTitle')}
            </h2>
            <p className="text-sm text-muted-foreground">{t('auth:signInSubtitle')}</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Username Field */}
            <div className="space-y-2">
              <Label htmlFor="username" required>
                {t('auth:username')}
              </Label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
                <Input
                  id="username"
                  type="text"
                  placeholder={t('auth:usernamePlaceholder')}
                  className="pl-11 h-12"
                  error={errors.email?.message}
                  {...register('email')}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" required>
                  {t('auth:password')}
                </Label>
                <button
                  type="button"
                  className="text-sm cursor-pointer text-sidebar-active hover:text-[#2d66d4] font-medium transition-colors"
                >
                  {t('auth:forgotPassword')}
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder={t('auth:passwordPlaceholder')}
                  className="pl-11 pr-11 h-12"
                  error={errors.password?.message}
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute cursor-pointer right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="cursor-pointer w-full h-12 bg-gradient-to-r from-sidebar-active to-indigo-700 hover:from-sidebar-active hover:to-indigo-800 text-white font-semibold shadow-lg shadow-sidebar-active/30 transition-all duration-200 hover:shadow-xl hover:shadow-sidebar-active/40"
              isLoading={loginMutation.isPending}
            >
              {t('auth:signIn')}
            </Button>

            {/* Divider */}
            {/* <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  {t('auth:orContinueWith')}
                </span>
              </div>
            </div> */}

            {/* Social Login Buttons */}
            {/* <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant="outline"
                className="h-11 cursor-pointer hover:bg-muted/50 transition-colors"
              >
                <Image
                  width={20}
                  height={20}
                  src={icons.iconGoogle}
                  alt="iconGoogle"
                  className="object-cover cursor-pointer"
                  priority
                />
                <span className="ml-2">{t('auth:google')}</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-11 cursor-pointer hover:bg-muted/50 transition-colors"
              >
                <Image
                  width={20}
                  height={20}
                  src={icons.iconZalo}
                  alt="iconZalo"
                  className="object-cover cursor-pointer"
                  priority
                />
                <span className="ml-2">{t('auth:zalo')}</span>
              </Button>
            </div> */}

            {/* Sign Up Link */}
            <p className="text-center text-sm text-muted-foreground">
              <Link href="/"
                type="button"
                className="text-sidebar-active cursor-pointer hover:text-[#2d66d4] font-semibold transition-colors"
              >
                Quay lại trang chủ
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}