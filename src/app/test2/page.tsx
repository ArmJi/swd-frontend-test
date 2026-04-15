'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Form,
  Input,
  Select,
  Radio,
  DatePicker,
  Button,
  Table,
  Space,
  Row,
  Col,
  Checkbox,
  Typography,
  Pagination,
  type InputRef,
} from 'antd';
import type { TableColumnsType, TableProps } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/store';
import {
  loadPersons,
  savePersonData,
  deletePerson,
  deleteSelected,
  setSelectedIds,
  setEditPerson,
  resetForm,
  type Person,
} from '@/store/slices/personSlice';
import { useLanguage } from '@/contexts/LanguageContext';
import dayjs from 'dayjs';
import styles from '@/styles/test2.module.scss';

const { Title } = Typography;

const PHONE_CODES = [
  { value: '+66', label: '🇹🇭 +66' },
  { value: '+1',  label: '🇺🇸 +1'  },
  { value: '+33', label: '🇫🇷 +33' },
];

// Thai ID format: X-XXXX-XXXXX-XX-X
const CID_LENGTHS = [1, 4, 5, 2, 1] as const;

const PAGE_SIZE = 5;

export default function Test2Page() {
  const [antdForm] = Form.useForm();
  const [currentPage, setCurrentPage] = useState(1);
  const { t } = useLanguage();
  const dispatch = useDispatch<AppDispatch>();
  const { persons, form: reduxForm, selectedIds } = useSelector(
    (state: RootState) => state.person
  );

  const cidRef0 = useRef<InputRef>(null);
  const cidRef1 = useRef<InputRef>(null);
  const cidRef2 = useRef<InputRef>(null);
  const cidRef3 = useRef<InputRef>(null);
  const cidRef4 = useRef<InputRef>(null);
  const cidRefs = [cidRef0, cidRef1, cidRef2, cidRef3, cidRef4];

  useEffect(() => {
    dispatch(loadPersons());
    antdForm.setFieldsValue({ phoneCode: '+66' });
  }, [dispatch]);

  // Sync antd form when editing a record
  useEffect(() => {
    if (reduxForm.editingId) {
      const cid = reduxForm.citizenId || '';
      const phone = reduxForm.phone || '';
      let phoneCode = '+66';
      let phoneNumber = phone;
      for (const { value } of PHONE_CODES) {
        if (phone.startsWith(value)) {
          phoneCode = value;
          phoneNumber = phone.slice(value.length);
          break;
        }
      }

      antdForm.setFieldsValue({
        prefix: reduxForm.prefix || undefined,
        firstName: reduxForm.firstName,
        lastName: reduxForm.lastName,
        birthDate: reduxForm.birthDate ? dayjs(reduxForm.birthDate) : null,
        nationality: reduxForm.nationality || undefined,
        cid0: cid.slice(0, 1),
        cid1: cid.slice(1, 5),
        cid2: cid.slice(5, 10),
        cid3: cid.slice(10, 12),
        cid4: cid.slice(12, 13),
        gender: reduxForm.gender,
        phoneCode,
        phoneNumber,
        passportNo: reduxForm.passportNo,
        expectedSalary: reduxForm.expectedSalary,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [reduxForm.editingId]);

  const handleSubmit = async () => {
    try {
      const values = await antdForm.validateFields();
      const citizenId = [
        values.cid0,
        values.cid1,
        values.cid2,
        values.cid3,
        values.cid4,
      ].join('');
      const phone = `${values.phoneCode}${values.phoneNumber}`;
      const birthDate = values.birthDate
        ? dayjs.isDayjs(values.birthDate)
          ? values.birthDate.format('YYYY-MM-DD')
          : String(values.birthDate)
        : '';

      dispatch(
        savePersonData({
          prefix: values.prefix,
          firstName: values.firstName,
          lastName: values.lastName,
          birthDate,
          nationality: values.nationality,
          citizenId,
          gender: values.gender,
          phone,
          passportNo: values.passportNo || '',
          expectedSalary: values.expectedSalary,
        })
      );

      antdForm.resetFields();
      antdForm.setFieldsValue({ phoneCode: '+66' });
    } catch {
      // antd shows inline validation errors
    }
  };

  const handleReset = () => {
    antdForm.resetFields();
    antdForm.setFieldsValue({ phoneCode: '+66' });
    dispatch(resetForm());
  };

  const handleEdit = (person: Person) => {
    dispatch(setEditPerson(person));
  };

  const handleDelete = (id: string) => {
    dispatch(deletePerson(id));
    window.alert('Delete Success');
  };

  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) return;
    dispatch(deleteSelected());
    window.alert('Delete Success');
  };

  const handleCidChange = (idx: number, val: string) => {
    if (val.length >= CID_LENGTHS[idx] && idx < 4) {
      cidRefs[idx + 1].current?.focus();
    }
  };

  const allIds = persons.map((p) => p.id);
  const isAllSelected = allIds.length > 0 && selectedIds.length === allIds.length;

  const handleSelectAll = (checked: boolean) => {
    dispatch(setSelectedIds(checked ? allIds : []));
  };

  const rowSelection: TableProps<Person>['rowSelection'] = {
    selectedRowKeys: selectedIds,
    onChange: (keys) => dispatch(setSelectedIds(keys as string[])),
  };

  const nationalityOptions = [
    { value: 'thai',     label: t('test2.thai')     },
    { value: 'american', label: t('test2.american') },
    { value: 'french',   label: t('test2.french')   },
  ];

  const columns: TableColumnsType<Person> = [
    {
      title: t('test2.table.name'),
      key: 'name',
      sorter: (a, b) =>
        `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`),
      render: (_: unknown, r: Person) => `${r.prefix} ${r.firstName} ${r.lastName}`,
    },
    {
      title: t('test2.table.gender'),
      dataIndex: 'gender',
      key: 'gender',
      sorter: (a, b) => a.gender.localeCompare(b.gender),
      render: (g: string) => {
        if (g === 'male') return t('test2.male');
        if (g === 'female') return t('test2.female');
        return t('test2.other');
      },
    },
    {
      title: t('test2.table.phone'),
      dataIndex: 'phone',
      key: 'phone',
      sorter: (a, b) => a.phone.localeCompare(b.phone),
    },
    {
      title: t('test2.table.nationality'),
      dataIndex: 'nationality',
      key: 'nationality',
      sorter: (a, b) => a.nationality.localeCompare(b.nationality),
      render: (n: string) => t(`test2.${n}`) || n,
    },
    {
      title: t('test2.table.actions'),
      key: 'actions',
      render: (_: unknown, record: Person) => (
        <Space>
          <div
            className={styles.btn}
            onClick={() => handleEdit(record)}
          >
            {t('test2.edit')}
          </div>
          <div
            className={styles.btn}  
            onClick={() => handleDelete(record.id)}
          >
            {t('test2.delete')}
          </div>
        </Space>
      ),
    },
  ];

  return (
    <div className={styles.page}>
      <Title level={3}>
        {t('test2.title')}
      </Title>

      {/* ── Form Card ── */}
      <div className={styles.formCard}>
        <Form
          form={antdForm}
          colon={true}
          layout="horizontal"
          className={styles.form}
          initialValues={{ phoneCode: '+66' }}
        >
          {/* Row 1: Title / Firstname / Lastname */}
          <div className={styles.row3col}>
            <Form.Item
              label={t('test2.prefix')}
              name="prefix"
              rules={[{ required: true, message: t('test2.validation.requiredPrefix') }]}
            >
              <Select
                options={[
                  { value: 'Mr.', label: t('test2.mr') },
                  { value: 'Mrs.', label: t('test2.mrs') },
                  { value: 'Miss', label: t('test2.ms') },
                ]}
              />
            </Form.Item>
            <Form.Item
              label={t('test2.firstName')}
              name="firstName"
              rules={[{ required: true, message: t('test2.validation.requiredFirstName') }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label={t('test2.lastName')}
              name="lastName"
              rules={[{ required: true, message: t('test2.validation.requiredLastName') }]}
            >
              <Input />
            </Form.Item>
          </div>

          {/* Row 2: Birthday / Nationality */}
          <div className={styles.row2col}>
            <Form.Item
              label={t('test2.birthDate')}
              name="birthDate"
              rules={[{ required: true, message: t('test2.validation.requiredBirthDate') }]}
            >
              <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
            </Form.Item>
            <Form.Item
              label={t('test2.nationality')}
              name="nationality"
              rules={[{ required: true, message: t('test2.validation.requiredNationality') }]}
            >
              <Select
                options={nationalityOptions}
              />
            </Form.Item>
          </div>

          {/* Row 3: CitizenID */}
          <Form.Item label={t('test2.citizenId')} required>
            <div className={styles.cidContainer}>
              {CID_LENGTHS.map((len, idx) => (
                <React.Fragment key={idx}>
                  <Form.Item
                    name={`cid${idx}`}
                    noStyle
                    rules={[
                      { required: true, message: '' },
                      { len, message: '' },
                    ]}
                  >
                    <Input
                      ref={cidRefs[idx]}
                      maxLength={len}
                      style={{ width: len * 18 + 20, textAlign: 'center' }}
                      onChange={(e) => handleCidChange(idx, e.target.value)}
                    />
                  </Form.Item>
                  {idx < 4 && <span className={styles.cidDash}>-</span>}
                </React.Fragment>
              ))}
            </div>
            <Form.Item noStyle shouldUpdate>
              {({ getFieldsError }) => {
                const hasError = getFieldsError(['cid0', 'cid1', 'cid2', 'cid3', 'cid4']).some(
                  (f) => f.errors.length > 0
                );
                return hasError ? (
                  <div className="ant-form-item-explain ant-form-item-explain-error">
                    {t('test2.validation.requiredCitizenId')}
                  </div>
                ) : null;
              }}
            </Form.Item>
          </Form.Item>

          {/* Row 4: Gender */}
          <Form.Item
            label={t('test2.gender')}
            name="gender"
            rules={[{ required: true, message: t('test2.validation.requiredGender') }]}
          >
            <Radio.Group>
              <Radio value="male">{t('test2.male')}</Radio>
              <Radio value="female">{t('test2.female')}</Radio>
              <Radio value="other">{t('test2.other')}</Radio>
            </Radio.Group>
          </Form.Item>

          {/* Row 5: Mobile Phone */}
          <Form.Item label={t('test2.phone')} required>
            <div className={styles.phoneContainer}>
              <Form.Item name="phoneCode" noStyle>
                <Select style={{ width: 90 }} options={PHONE_CODES} />
              </Form.Item>
              <span className={styles.phoneSep}>-</span>
              <Form.Item
                name="phoneNumber"
                noStyle
                rules={[
                  { required: true, message: t('test2.validation.requiredPhone') },
                  { pattern: /^\d{9,10}$/, message: t('test2.validation.invalidPhone') },
                ]}
              >
                <Input style={{ flex: 1 }} />
              </Form.Item>
            </div>
          </Form.Item>

          {/* Row 6: Passport No */}
          <Form.Item label={t('test2.passportNo')} name="passportNo">
            <Input/>
          </Form.Item>

          {/* Row 7: Expected Salary + Buttons */}
          <Row align="middle" gutter={[8, 0]}>
            <Col flex="1">
              <Form.Item
                label={t('test2.expectedSalary')}
                name="expectedSalary"
                rules={[
                  { required: true, message: t('test2.validation.requiredSalary') },
                  { pattern: /^\d+(\.\d{1,2})?$/, message: t('test2.validation.invalidSalary') },
                ]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col flex="none">
              <Form.Item>
                <Space>
                  <Button onClick={handleReset}>{t('test2.resetForm')}</Button>
                  <Button onClick={handleSubmit}>
                    {t('test2.submit')}
                  </Button>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </div>

      {/* ── Select All + Delete ── */}
      <div className={styles.tableActions}>
        <Checkbox
          checked={isAllSelected}
          indeterminate={selectedIds.length > 0 && !isAllSelected}
          onChange={(e) => handleSelectAll(e.target.checked)}
        >
          {t('test2.selectAll')}
        </Checkbox>
        <Button
          danger
          disabled={selectedIds.length === 0}
          onClick={handleDeleteSelected}
        >
          {t('test2.deleteSelected')}
        </Button>
      </div>

      {/* ── Pagination ── */}
      <div className={styles.paginationBar}>
        <Pagination
          current={currentPage}
          pageSize={PAGE_SIZE}
          total={persons.length}
          onChange={(page) => setCurrentPage(page)}
          showSizeChanger={false}
          itemRender={(_page, type, originalElement) => {
            const totalPages = Math.ceil(persons.length / PAGE_SIZE);
            if (type === 'prev') {
              const disabled = currentPage <= 1;
              return (
                <span style={{ opacity: disabled ? 0.5 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}>
                  {t('test2.prev')}
                </span>
              );
            }
            if (type === 'next') {
              const disabled = currentPage >= totalPages;
              return (
                <span style={{ opacity: disabled ? 0.5 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}>
                  {t('test2.next')}
                </span>
              );
            }
            return originalElement;
          }}
        />
      </div>

      {/* ── Table ── */}
      <Table<Person>
        rowKey="id"
        rowSelection={rowSelection}
        columns={columns}
        dataSource={persons.slice(
          (currentPage - 1) * PAGE_SIZE,
          currentPage * PAGE_SIZE
        )}
        pagination={false}
        className={styles.table}
      />

    </div>
  );
}
