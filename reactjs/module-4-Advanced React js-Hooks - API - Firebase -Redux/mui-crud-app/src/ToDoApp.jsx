
import React, { useState } from "react";

import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Stack,
  Grid,
  IconButton,
  Tabs,
  Tab,
  Menu,
  MenuItem,
  LinearProgress,
  Divider,
} from "@mui/material";

export default function ToDoApp() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Design homepage UI",
      priority: "High",
      completed: false,
    },
    {
      id: 2,
      title: "Complete React components",
      priority: "Medium",
      completed: false,
    },
    {
      id: 3,
      title: "Review project documentation",
      priority: "Low",
      completed: true,
    },
    {
      id: 4,
      title: "Update dashboard layout",
      priority: "Medium",
      completed: true,
    },
  ]);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");

  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);

  // Statistics
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const pending = total - completed;

  const progress =
    total === 0 ? 0 : (completed / total) * 100;

  // Add Task
  const addTask = () => {
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      priority,
      completed: false,
    };

    setTasks((prev) => [newTask, ...prev]);
    setTitle("");
    setPriority("Medium");
  };

  // Complete Task
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );

    setAnchorEl(null);
    setSelectedTask(null);
  };

  // Filter Tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Pending") return !task.completed;

    if (filter === "Completed") return task.completed;

    return true;
  });

  const priorityColor = {
    High: "error",
    Medium: "warning",
    Low: "success",
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F4F6FA",
        py: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="md">

        {/* HEADER */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={4}
        >
          <Box>
            <Typography
              variant="h4"
              fontWeight={800}
              color="#17233B"
            >
              My Tasks
            </Typography>

            <Typography color="text.secondary" mt={0.5}>
              Stay organized and get things done.
            </Typography>
          </Box>

          <Box
            sx={{
              width: 52,
              height: 52,
              bgcolor: "#E4EAFE",
              borderRadius: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              fontSize={30}
              fontWeight={800}
              color="#536DFE"
            >
              ✓
            </Typography>
          </Box>
        </Stack>

        {/* STATISTICS */}
        <Grid container spacing={2} mb={3}>
          {[
            {
              label: "Total Tasks",
              value: total,
              color: "#536DFE",
            },
            {
              label: "Completed",
              value: completed,
              color: "#16A37B",
            },
            {
              label: "Pending",
              value: pending,
              color: "#E99A36",
            },
          ].map((item) => (
            <Grid item xs={4} key={item.label}>
              <Card
                elevation={0}
                sx={{
                  borderRadius: 3,
                  height: "100%",
                }}
              >
                <CardContent>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {item.label}
                  </Typography>

                  <Typography
                    variant="h4"
                    fontWeight={800}
                    color={item.color}
                    mt={1}
                  >
                    {item.value}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* PROGRESS CARD */}
        <Card
          elevation={0}
          sx={{ borderRadius: 3, mb: 3 }}
        >
          <CardContent sx={{ p: 3 }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              mb={1.5}
            >
              <Typography fontWeight={700}>
                Your Progress
              </Typography>

              <Typography
                color="#536DFE"
                fontWeight={700}
              >
                {Math.round(progress)}%
              </Typography>
            </Stack>

            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 10,
                borderRadius: 5,
                bgcolor: "#E8ECF5",
                "& .MuiLinearProgress-bar": {
                  bgcolor: "#536DFE",
                  borderRadius: 5,
                },
              }}
            />

            <Typography
              variant="caption"
              color="text.secondary"
              mt={1}
              display="block"
            >
              {completed} of {total} tasks completed
            </Typography>
          </CardContent>
        </Card>

        {/* ADD TASK */}
        <Card
          elevation={0}
          sx={{ borderRadius: 3, mb: 3 }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography
              variant="h6"
              fontWeight={700}
              mb={2}
            >
              Add New Task
            </Typography>

            <Stack spacing={2}>
              <TextField
                fullWidth
                placeholder="What needs to be done?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") addTask();
                }}
              />

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
              >
                <TextField
                  select
                  label="Priority"
                  value={priority}
                  onChange={(e) =>
                    setPriority(e.target.value)
                  }
                  fullWidth
                  size="small"
                >
                  <MenuItem value="High">High</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="Low">Low</MenuItem>
                </TextField>

                <Button
                  variant="contained"
                  onClick={addTask}
                  sx={{
                    minWidth: 140,
                    bgcolor: "#536DFE",
                    borderRadius: 2,
                    textTransform: "none",
                    fontWeight: 700,
                    fontSize: 15,
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: "#4055DD",
                      boxShadow: "none",
                    },
                  }}
                >
                  + Add Task
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        {/* TASK LIST */}
        <Card
          elevation={0}
          sx={{ borderRadius: 3 }}
        >
          <CardContent sx={{ p: 3 }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              mb={2}
            >
              <Typography
                variant="h6"
                fontWeight={700}
              >
                Your Tasks
              </Typography>

              <Chip
                label={`${total} Tasks`}
                size="small"
                sx={{
                  bgcolor: "#EEF0FF",
                  color: "#536DFE",
                  fontWeight: 700,
                }}
              />
            </Stack>

            {/* FILTER TABS */}
            <Tabs
              value={filter}
              onChange={(e, value) => setFilter(value)}
              variant="scrollable"
              sx={{
                mb: 2,
                "& .MuiTabs-indicator": {
                  bgcolor: "#536DFE",
                },
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontWeight: 600,
                  minWidth: 85,
                },
                "& .Mui-selected": {
                  color: "#536DFE",
                },
              }}
            >
              <Tab label="All" value="All" />
              <Tab label="Pending" value="Pending" />
              <Tab label="Completed" value="Completed" />
            </Tabs>

            <Divider sx={{ mb: 2 }} />

            {/* EMPTY STATE */}
            {filteredTasks.length === 0 ? (
              <Box textAlign="center" py={6}>
                <Typography
                  fontSize={40}
                  color="#AAB2C0"
                >
                  ✓
                </Typography>

                <Typography
                  fontWeight={700}
                  color="text.primary"
                >
                  No tasks found
                </Typography>

                <Typography
                  color="text.secondary"
                  variant="body2"
                >
                  Add a new task to get started.
                </Typography>
              </Box>
            ) : (
              <Stack spacing={1.5}>
                {filteredTasks.map((task) => (
                  <Box
                    key={task.id}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      p: 1.5,
                      border: "1px solid #EDF0F5",
                      borderRadius: 2,
                      bgcolor: "#FFFFFF",
                      transition: "0.2s",
                      "&:hover": {
                        borderColor: "#C8D0FF",
                        bgcolor: "#FAFBFF",
                      },
                    }}
                  >
                    {/* CHECKBOX */}
                    <Checkbox
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                      sx={{
                        color: "#AAB2C0",
                        "&.Mui-checked": {
                          color: "#16A37B",
                        },
                      }}
                    />

                    {/* TASK TITLE */}
                    <Box flex={1} minWidth={0}>
                      <Typography
                        fontWeight={600}
                        sx={{
                          textDecoration: task.completed
                            ? "line-through"
                            : "none",
                          color: task.completed
                            ? "#9AA3B2"
                            : "#26334B",
                          overflowWrap: "anywhere",
                        }}
                      >
                        {task.title}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        {task.completed
                          ? "Completed"
                          : "In progress"}
                      </Typography>
                    </Box>

                    {/* PRIORITY */}
                    <Chip
                      label={task.priority}
                      size="small"
                      color={priorityColor[task.priority]}
                      sx={{ fontWeight: 600 }}
                    />

                    {/* MORE OPTIONS */}
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        setAnchorEl(e.currentTarget);
                        setSelectedTask(task.id);
                      }}
                    >
                      <Typography
                        fontSize={22}
                        color="#8993A4"
                        lineHeight={1}
                      >
                        ⋮
                      </Typography>
                    </IconButton>
                  </Box>
                ))}
              </Stack>
            )}

            {/* DELETE MENU */}
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => {
                setAnchorEl(null);
                setSelectedTask(null);
              }}
            >
              <MenuItem
                onClick={() => deleteTask(selectedTask)}
                sx={{ color: "error.main" }}
              >
                <Typography mr={1}>×</Typography>
                Delete Task
              </MenuItem>
            </Menu>
          </CardContent>
        </Card>

        {/* FOOTER */}
        <Typography
          textAlign="center"
          color="text.secondary"
          variant="body2"
          mt={4}
        >
          Made for productivity ✨
        </Typography>

      </Container>
    </Box>
  );
}
