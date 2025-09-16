
import React from "react";
import { Activity, CircleCheck, Clock, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import AnimatedContent from "@/animation/AnimatedContent/AnimatedContent";

interface ActivityItem {
    id: string;
    title: string;
    time: string;
    type: "info" | "success" | "warning" | "pending";
}

const activities: ActivityItem[] = [
    {
        id: "act1",
        title: "Withdrawal confirmed",
        time: "Just now",
        type: "success",
    },
    {
        id: "act2",
        title: "New login detected",
        time: "2 hours ago",
        type: "warning",
    },
    {
        id: "act3",
        title: "Password updated",
        time: "Yesterday",
        type: "info",
    },
    {
        id: "act4",
        title: "Bitcoin deposit pending",
        time: "Yesterday",
        type: "pending",
    },
];

const getActivityIcon = (type: string) => {
    switch (type) {
        case "success":
            return <CircleCheck size={20} className="text-green-500" />;
        case "warning":
            return <AlertCircle size={20} className="text-amber-500" />;
        case "pending":
            return <Clock size={20} className="text-blue-500" />;
        default:
            return <Activity size={20} className="text-muted-foreground" />;
    }
};

const RecentActivity = () => {
    return (
        <AnimatedContent
            distance={50}
            direction="vertical"
            reverse={false}
            config={{ tension: 80, friction: 20 }}
            initialOpacity={0}
            animateOpacity
            scale={1.0}
            threshold={0.2}
            delay={500}
        >
            <div className="rounded-md border bg-[#151a28] p-4">
                <h2 className="md:text-2xl text-xl font-semibold mb-4">Recent Activity</h2>

                <div className="space-y-4">
                    {activities.map((activity) => (
                        <div
                            key={activity.id}
                            className="flex gap-3 p-1 rounded-lg hover:bg-muted/50 transition-colors"
                        >
                            <div className={cn(
                                "p-2 rounded-full flex justify-center items-center w-10 h-10",
                                activity.type === "success" && "bg-green-500/10",
                                activity.type === "warning" && "bg-amber-500/10",
                                activity.type === "pending" && "bg-blue-500/10",
                                activity.type === "info" && "bg-muted",
                            )}>
                                {getActivityIcon(activity.type)}
                            </div>
                            <div>
                                <p className="text-sm font-medium">{activity.title}</p>
                                <p className="text-xs text-muted-foreground">{activity.time}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="w-full mt-4 py-2 text-center text-sm font-medium text-primary hover:underline transition-colors">
                    View All Activities
                </button>
            </div>
        </AnimatedContent>
    );
};

export default RecentActivity;