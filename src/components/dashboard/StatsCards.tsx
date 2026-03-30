"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/useLanguage";
import { BarChart3, Radio, Sparkles, TrendingUp } from "lucide-react";

interface StatsCardsProps {
  totalItems: number;
  sourcesActive: number;
  todayNew: number;
  topTopic: string;
}

export function StatsCards({
  totalItems,
  sourcesActive,
  todayNew,
  topTopic,
}: StatsCardsProps) {
  const { t } = useLanguage();

  const cards = [
    {
      label: t("totalItems"),
      value: totalItems.toLocaleString(),
      icon: BarChart3,
      color: "text-blue-400",
    },
    {
      label: t("sourcesActive"),
      value: sourcesActive.toString(),
      icon: Radio,
      color: "text-green-400",
    },
    {
      label: t("todayNew"),
      value: todayNew.toString(),
      icon: Sparkles,
      color: "text-amber-400",
    },
    {
      label: t("topTopic"),
      value: topTopic,
      icon: TrendingUp,
      color: "text-purple-400",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label} className="bg-card border-border">
          <CardContent className="flex items-center gap-3 p-4">
            <div className={`${card.color}`}>
              <card.icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground truncate">
                {card.label}
              </p>
              <p className="text-lg font-semibold truncate">{card.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
