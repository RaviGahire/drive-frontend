import {
  BriefcaseBusiness,
  FileImage,
  FileSpreadsheet,
  FileText,
  File,
  Video,
} from 'lucide-react';

export const folders = [
  { name: 'Documents', details: '24 files · 1.2 GB', icon: <FileText size={16}/>, color: 'bg-primary-container text-on-primary-container' },
  { name: 'Images', details: '118 files · 1.8 GB', icon: <FileImage size={16}/>, color: 'bg-info-container text-info' },
  { name: 'Videos', details: '8 files · 2.4 GB', icon: <Video size={16}/>, color: 'bg-warning-container text-warning' },
  { name: 'Projects', details: '16 files · 1.0 GB', icon: <BriefcaseBusiness size={16}/>, color: 'bg-success-container text-on-success-container' },
];

export const recentFiles = [
  {
    name: 'Project-Documentation.pdf',
    details: '4.2 MB · Uploaded Dec 24, 2026',
    icon: <FileText size={16} />,
    color: 'bg-danger-container text-on-danger-container',
  },
  {
    name: 'Website-Design.fig',
    details: '28.6 MB · Uploaded Dec 23, 2026',
    icon: <File size={16}/>,
    color: 'bg-primary-container text-on-primary-container',
  },
  {
    name: 'Company-Report.xlsx',
    details: '1.8 MB · Uploaded Dec 22, 2026',
    icon: <FileSpreadsheet size={16} />,
    color: 'bg-success-container text-on-success-container',
  },
  {
    name: 'Profile-Photo.png',
    details: '3.4 MB · Uploaded Dec 21, 2026',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=120&fit=crop',
  },
];

export const activities = [
  {
    text: (
      <>
        Uploaded <strong>Project-Documentation.pdf</strong>
      </>
    ),
    time: 'Today at 9:42 AM · Documents',
    IconName: 'upload',
  },
  {
    text: (
      <>
        Starred <strong>Website-Design.fig</strong>
      </>
    ),
    time: 'Yesterday at 4:15 PM · Projects',
    IconName: 'star',
  },
  {
    text: (
      <>
        Created folder <strong>Q4 Deliverables</strong>
      </>
    ),
    time: 'Dec 22, 2026 · Projects',
    IconName: 'folder',
  },
];
