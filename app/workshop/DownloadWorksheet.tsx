'use client';

import { useEffect, useState } from 'react';
import styles from './workshop.module.css';

export function DownloadWorksheet({ slug, title, url, steps }: {
  slug: string;
  title: string;
  url: string;
  steps: string[];
}) {
  const [available, setAvailable] = useState(false);
  useEffect(() => setAvailable(true), []);

  function download(form: HTMLFormElement) {
    const data = new FormData(form);
    const checked = new Set(data.getAll('checked'));
    const lines = [
      title, url, '',
      'Equipment', String(data.get('equipment') || '').trim() || '(unspecified)', '',
      'Checks tried', ...steps.map((step) => `[${checked.has(step) ? 'x' : ' '}] ${step}`),
      '', 'What changed', String(data.get('observations') || '').trim() || '(no notes)',
    ];
    const file = URL.createObjectURL(new Blob([lines.join('\n') + '\n'], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = file;
    link.download = slug + '-worksheet.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(file), 1000);
  }

  return available ? (
    <button type="button" className={styles.download} onClick={(event) => {
      const form = event.currentTarget.form;
      if (form) download(form);
    }}>
      Download worksheet
    </button>
  ) : null;
}
