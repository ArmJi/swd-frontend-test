'use client';

import React from 'react';
import { Select } from 'antd';
import { useLanguage } from '@/contexts/LanguageContext';

const { Option } = Select;

export default function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();

  return (
    <div>
      <Select
        value={language}
        onChange={changeLanguage}
        size="small"
        variant="borderless"
      >
        <Option value="th">TH</Option>
        <Option value="en">EN</Option>
      </Select>
    </div>
  );
}
