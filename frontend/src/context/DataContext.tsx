import { createContext, useContext, useState, ReactNode } from 'react';
import { Task, Submission } from '../types';
import { initialTasks, initialSubmissions, currentUser } from '../data/mockData';

interface DataContextType {
  tasks: Task[];
  submissions: Submission[];
  addTask: (task: Omit<Task, 'id'>) => void;
  submitProof: (taskId: string, proofUrl: string, notes: string) => void;
  approveSubmission: (submissionId: string) => void;
  rejectSubmission: (submissionId: string) => void;
  getTaskById: (id: string) => Task | undefined;
  getTasksForAmbassador: () => Task[];
  getSubmissionsForAmbassador: () => Submission[];
  getSubmissionsForAdmin: () => Submission[];
  getPendingCount: () => number;
}

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [submissions, setSubmissions] = useState<Submission[]>(initialSubmissions);

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...task,
      id: `t-${Date.now()}`,
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const submitProof = (taskId: string, proofUrl: string, notes: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    const newSub: Submission = {
      id: `s-${Date.now()}`,
      taskId,
      userId: currentUser.id,
      userName: currentUser.name,
      userCollege: currentUser.college,
      proofType: 'link',
      proofUrl,
      notes,
      status: 'pending',
      submittedAt: new Date().toISOString().split('T')[0],
      points: task.points,
      taskTitle: task.title,
      taskType: task.type,
    };
    setSubmissions(prev => [newSub, ...prev]);
  };

  const approveSubmission = (submissionId: string) => {
    setSubmissions(prev =>
      prev.map(s => s.id === submissionId ? { ...s, status: 'approved' as const } : s)
    );
  };

  const rejectSubmission = (submissionId: string) => {
    setSubmissions(prev =>
      prev.map(s => s.id === submissionId ? { ...s, status: 'rejected' as const } : s)
    );
  };

  const getTaskById = (id: string) => tasks.find(t => t.id === id);

  const getTasksForAmbassador = () => tasks.filter(t => t.status === 'active');

  const getSubmissionsForAmbassador = () =>
    submissions.filter(s => s.userId === currentUser.id);

  const getSubmissionsForAdmin = () =>
    [...submissions].sort((a, b) => {
      if (a.status === 'pending' && b.status !== 'pending') return -1;
      if (a.status !== 'pending' && b.status === 'pending') return 1;
      return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
    });

  const getPendingCount = () =>
    submissions.filter(s => s.status === 'pending').length;

  return (
    <DataContext.Provider value={{
      tasks,
      submissions,
      addTask,
      submitProof,
      approveSubmission,
      rejectSubmission,
      getTaskById,
      getTasksForAmbassador,
      getSubmissionsForAmbassador,
      getSubmissionsForAdmin,
      getPendingCount,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
