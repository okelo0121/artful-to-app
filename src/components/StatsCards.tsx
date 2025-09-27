import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  label: string;
  value: string;
  subtext: string;
  color?: "primary" | "success" | "secondary";
}

function StatCard({ label, value, subtext, color = "primary" }: StatCardProps) {
  const colorClasses = {
    primary: "text-primary border-primary/20 bg-primary/5",
    success: "text-success border-success/20 bg-success/5", 
    secondary: "text-secondary-foreground border-secondary/20 bg-secondary/5"
  };

  return (
    <Card className={`${colorClasses[color]} border-2 transition-all duration-300 hover:shadow-glow hover:scale-105`}>
      <CardContent className="p-4">
        <div className="text-center">
          <div className={`text-2xl font-bold mb-1 ${color === 'success' ? 'text-success' : color === 'primary' ? 'text-primary' : 'text-secondary-foreground'}`}>
            {value}
          </div>
          <div className="text-xs text-muted-foreground">{subtext}</div>
        </div>
      </CardContent>
    </Card>
  );
}

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 animate-slide-up">
      <StatCard
        label="Items"
        value="20.5k"
        subtext="Items Listed"
        color="primary"
      />
      <StatCard
        label="Volume"
        value="20 ETH"
        subtext="24hr Volume"
        color="success"
      />
      <StatCard
        label="Users"
        value="20.5k"
        subtext="Active Users"
        color="secondary"
      />
    </div>
  );
}