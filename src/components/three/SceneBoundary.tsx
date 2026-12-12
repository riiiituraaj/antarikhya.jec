"use client";

import { Component, useSyncExternalStore, type ReactNode } from "react";

let supported: boolean | undefined;
function canRender() {
  if (supported !== undefined) return supported;
  try {
    const context = document.createElement("canvas").getContext("webgl2");
    supported = Boolean(context);
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    supported = false;
  }
  return supported;
}
const subscribe = () => () => {};
const serverSnapshot = () => false;

class RenderBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function SceneBoundary({
  children,
  fallback = null,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const available = useSyncExternalStore(subscribe, canRender, serverSnapshot);
  return available ? <RenderBoundary fallback={fallback}>{children}</RenderBoundary> : fallback;
}
