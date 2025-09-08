import { useContext, useMemo, lazy, Suspense, useEffect, useState } from "react";
import {
  AddButton,
  GreetingHeader,
  Offline,
  ProgressPercentageContainer,
  StyledProgress,
  TaskCompletionText,
  TaskCountClose,
  TaskCountHeader,
  TaskCountTextContainer,
  TasksCount,
  TasksCountContainer,
} from "../styles";

import { Emoji } from "emoji-picker-react";
import { Box, Button, CircularProgress, Tooltip, Typography } from "@mui/material";
import { useOnlineStatus } from "../hooks/useOnlineStatus";
import { AddRounded, CloseRounded, TodayRounded, UndoRounded, WifiOff } from "@mui/icons-material";
import { UserContext } from "../contexts/UserContext";
import { useResponsiveDisplay } from "../hooks/useResponsiveDisplay";
import { useNavigate } from "react-router-dom";
import { AnimatedGreeting } from "../components/AnimatedGreeting";
import { showToast } from "../utils";

// Lazy load task list
const TasksList = lazy(() =>
  import("../components/tasks/TasksList").then((module) => ({ default: module.TasksList })),
);

// ✅ New filter type
type FilterType = "ALL" | "TODAY" | "WEEK" | "CUSTOM";

const Home = () => {
  const { user, setUser } = useContext(UserContext);
  const { tasks, emojisStyle, settings, name } = user;

  const [filter, setFilter] = useState<FilterType>("ALL");
  const [customRange, setCustomRange] = useState<{ start: Date; end: Date } | null>(null);
  const [filteredTasks, setFilteredTasks] = useState(tasks);

  const isOnline = useOnlineStatus();
  const n = useNavigate();
  const isMobile = useResponsiveDisplay();

  useEffect(() => {
    document.title = "Todo App";
  }, []);

  // 🔹 Filter tasks whenever filter or tasks change
  useEffect(() => {
    const today = new Date();
    let newTasks = tasks;

    if (filter === "TODAY") {
      newTasks = tasks.filter(
        (t) => t.deadline && new Date(t.deadline).toDateString() === today.toDateString(),
      );
    } else if (filter === "WEEK") {
      const weekFromNow = new Date();
      weekFromNow.setDate(today.getDate() + 7);
      newTasks = tasks.filter((t) => {
        if (!t.deadline) return false;
        const d = new Date(t.deadline);
        return d >= today && d <= weekFromNow;
      });
    } else if (filter === "CUSTOM" && customRange) {
      newTasks = tasks.filter((t) => {
        if (!t.deadline) return false;
        const d = new Date(t.deadline);
        return d >= customRange.start && d <= customRange.end;
      });
    }

    setFilteredTasks(newTasks);
  }, [filter, customRange, tasks]);

  // 🔹 Task statistics (based on filtered tasks)
  const taskStats = useMemo(() => {
    const completedCount = filteredTasks.filter((task) => task.done).length;
    const completedPercentage =
      filteredTasks.length > 0 ? (completedCount / filteredTasks.length) * 100 : 0;

    const today = new Date().setHours(0, 0, 0, 0);
    const dueTodayTasks = filteredTasks.filter((task) => {
      if (task.deadline) {
        const taskDeadline = new Date(task.deadline).setHours(0, 0, 0, 0);
        return taskDeadline === today && !task.done;
      }
      return false;
    });

    return {
      completedTasksCount: completedCount,
      completedTaskPercentage: completedPercentage,
      tasksWithDeadlineTodayCount: dueTodayTasks.length,
      tasksDueTodayNames: dueTodayTasks.map((t) => t.name),
    };
  }, [filteredTasks]);

  const timeGreeting = useMemo(() => {
    const currentHour = new Date().getHours();
    if (currentHour < 12 && currentHour >= 5) {
      return "Good morning";
    } else if (currentHour < 18 && currentHour > 12) {
      return "Good afternoon";
    } else {
      return "Good evening";
    }
  }, []);

  const taskCompletionText = useMemo(() => {
    const percentage = taskStats.completedTaskPercentage;
    switch (true) {
      case percentage === 0:
        return "No tasks completed yet. Keep going!";
      case percentage === 100:
        return "Congratulations! All tasks completed!";
      case percentage >= 75:
        return "Almost there!";
      case percentage >= 50:
        return "You're halfway there! Keep it up!";
      case percentage >= 25:
        return "You're making good progress.";
      default:
        return "You're just getting started.";
    }
  }, [taskStats.completedTaskPercentage]);

  const updateShowProgressBar = (value: boolean) => {
    setUser((prevUser) => ({
      ...prevUser,
      settings: {
        ...prevUser.settings,
        showProgressBar: value,
      },
    }));
  };

  return (
    <>
      <GreetingHeader>
        <Emoji unified="1f44b" emojiStyle={emojisStyle} /> &nbsp; {timeGreeting}
        {name && (
          <span translate="no">
            , <span>{name}</span>
          </span>
        )}
      </GreetingHeader>

      <AnimatedGreeting />

      {/* 🔹 Filter Section */}
      <div style={{ marginTop: "1rem", marginBottom: "1rem", display: "flex", gap: "12px" }}>
        <Button
          variant={filter === "ALL" ? "contained" : "outlined"}
          onClick={() => setFilter("ALL")}
        >
          All
        </Button>
        <Button
          variant={filter === "TODAY" ? "contained" : "outlined"}
          onClick={() => setFilter("TODAY")}
        >
          Today
        </Button>
        <Button
          variant={filter === "WEEK" ? "contained" : "outlined"}
          onClick={() => setFilter("WEEK")}
        >
          This Week
        </Button>

        {/* Custom Date Range */}
        <input
          type="date"
          onChange={(e) =>
            setCustomRange((prev) => ({
              start: new Date(e.target.value),
              end: prev?.end ?? new Date(),
            }))
          }
        />
        <input
          type="date"
          onChange={(e) =>
            setCustomRange((prev) => ({
              start: prev?.start ?? new Date(),
              end: new Date(e.target.value),
            }))
          }
        />
        <Button
          variant={filter === "CUSTOM" ? "contained" : "outlined"}
          onClick={() => setFilter("CUSTOM")}
        >
          Apply
        </Button>
      </div>

      {!isOnline && (
        <Offline>
          <WifiOff /> You're offline but you can use the app!
        </Offline>
      )}

      {filteredTasks.length > 0 && settings.showProgressBar && (
        <TasksCountContainer>
          <TasksCount glow={settings.enableGlow}>
            <TaskCountClose
              size="small"
              onClick={() => {
                updateShowProgressBar(false);
                showToast(
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    Progress bar hidden. You can enable it in settings.
                    <Button
                      variant="contained"
                      sx={{ p: "12px 32px" }}
                      onClick={() => updateShowProgressBar(true)}
                      startIcon={<UndoRounded />}
                    >
                      Undo
                    </Button>
                  </span>,
                );
              }}
            >
              <CloseRounded />
            </TaskCountClose>
            <Box sx={{ position: "relative", display: "inline-flex" }}>
              <StyledProgress
                variant="determinate"
                value={taskStats.completedTaskPercentage}
                size={64}
                thickness={5}
                aria-label="Progress"
                glow={settings.enableGlow}
              />

              <ProgressPercentageContainer
                glow={settings.enableGlow && taskStats.completedTaskPercentage > 0}
              >
                <Typography
                  variant="caption"
                  component="div"
                  color="white"
                  sx={{ fontSize: "16px", fontWeight: 600 }}
                >{`${Math.round(taskStats.completedTaskPercentage)}%`}</Typography>
              </ProgressPercentageContainer>
            </Box>
            <TaskCountTextContainer>
              <TaskCountHeader>
                {taskStats.completedTasksCount === 0
                  ? `You have ${filteredTasks.length} task${filteredTasks.length > 1 ? "s" : ""} to complete.`
                  : `You've completed ${taskStats.completedTasksCount} out of ${filteredTasks.length} tasks.`}
              </TaskCountHeader>
              <TaskCompletionText>{taskCompletionText}</TaskCompletionText>
              {taskStats.tasksWithDeadlineTodayCount > 0 && (
                <span
                  style={{
                    opacity: 0.8,
                    display: "inline-block",
                  }}
                >
                  <TodayRounded sx={{ fontSize: "20px", verticalAlign: "middle" }} />
                  &nbsp;Tasks due today:&nbsp;
                  <span translate="no">
                    {new Intl.ListFormat("en", { style: "long" }).format(
                      taskStats.tasksDueTodayNames,
                    )}
                  </span>
                </span>
              )}
            </TaskCountTextContainer>
          </TasksCount>
        </TasksCountContainer>
      )}

      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" alignItems="center">
            <CircularProgress />
          </Box>
        }
      >
        {/* ✅ Pass filtered tasks instead of all tasks */}
        <TasksList tasks={filteredTasks} />
      </Suspense>

      {!isMobile && (
        <Tooltip title={tasks.length > 0 ? "Add New Task" : "Add Task"} placement="left">
          <AddButton
            animate={tasks.length === 0}
            glow={settings.enableGlow}
            onClick={() => n("add")}
            aria-label="Add Task"
          >
            <AddRounded style={{ fontSize: "44px" }} />
          </AddButton>
        </Tooltip>
      )}
    </>
  );
};

export default Home;
