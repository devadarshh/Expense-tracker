"use client";

import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { useAuth } from "@/context/AuthContext";

export const useSocket = () => {
  const { user } = useAuth();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [alert, setAlert] = useState<{
    message: string;
    totalSpent: number;
    limit: number;
  } | null>(null);

  useEffect(() => {
    if (!user) return;

    const socketInstance = io(
      process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5001",
    );
    setSocket(socketInstance);

    socketInstance.on(`budget_alert_${user.id}`, (data) => {
      setAlert(data);
      // Auto-clear alert after 5 seconds
      setTimeout(() => setAlert(null), 5000);
    });

    return () => {
      socketInstance.disconnect();
    };
  }, [user]);

  return { socket, alert };
};
