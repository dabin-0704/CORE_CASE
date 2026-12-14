import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  friendlyMessage: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      friendlyMessage: '일시적인 오류가 발생했습니다. 새로고침 후 다시 시도해 주세요.',
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let friendlyMessage =
      '일시적인 오류가 발생했습니다. 새로고침 후 다시 시도해 주세요.';
    try {
      const parsed = JSON.parse(error.message);
      if (parsed && typeof parsed.error === 'string') {
        if (parsed.error.toLowerCase().includes('permission')) {
          friendlyMessage =
            '회원 권한 확인 중 문제가 발생했습니다. 로그인 상태를 확인한 뒤 다시 시도해 주세요.';
        } else {
          friendlyMessage =
            '데이터 동기화 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
        }
      }
    } catch {
      // keep default friendly Korean message
    }
    return {
      hasError: true,
      friendlyMessage,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-sky-50 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white/90 backdrop-blur-xl border border-pink-200 rounded-3xl p-8 text-center shadow-xl space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-500 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <div className="text-[11px] font-black tracking-widest uppercase text-pink-500 font-mono">
                CORE_CASE NOTICE
              </div>
              <h2 className="text-xl font-black text-slate-900">
                화면을 불러오는 중 문제가 발생했어요
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                {this.state.friendlyMessage}
              </p>
            </div>
            <button
              type="button"
              onClick={this.handleReset}
              className="w-full py-3.5 rounded-xl bg-slate-900 text-white text-xs font-extrabold hover:bg-slate-800 transition-colors inline-flex items-center justify-center gap-2 shadow-md"
            >
              <RotateCcw className="w-4 h-4" />
              <span>페이지 새로고침</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
