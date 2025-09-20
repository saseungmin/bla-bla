/** biome-ignore-all lint/correctness/noChildrenProp: <explanation> */
import { useForm } from '@tanstack/react-form';
import type React from 'react';
import { z } from 'zod';
import { Button } from '../ui/button';
import { FormField } from '../ui/form-field';

const userFormSchema = z.object({
  name: z.string().min(1, '이름을 입력해주세요'),
  email: z.email('올바른 이메일 형식을 입력해주세요'),
  yearsOfExperience: z.enum(['0-3 years', '4-7 years', '8+ years']),
  link: z.url('올바른 URL 형식을 입력해주세요').or(z.literal('')),
});

export interface UserFormData {
  name: string;
  email: string;
  yearsOfExperience?: '0-3 years' | '4-7 years' | '8+ years';
  link?: string;
}

interface UserFormProps {
  initialData?: Partial<UserFormData>;
  onSubmit: (data: UserFormData) => void;
  onCancel: () => void;
}

export const UserForm: React.FC<UserFormProps> = ({
  initialData = {},
  onSubmit,
  onCancel,
}) => {
  const form = useForm({
    defaultValues: {
      name: initialData.name || '',
      email: initialData.email || '',
      yearsOfExperience: initialData.yearsOfExperience,
      link: initialData.link,
    },
    onSubmit: async ({ value }) => {
      onSubmit(value);
    },
    validators: {
      onChange: userFormSchema,
    },
  });

  return (
    <div className="p-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        className="space-y-4"
      >
        <form.Field
          name="name"
          children={(field) => (
            <FormField
              required
              label="이름"
              placeholder="이름을 입력하세요"
              value={field.state.value}
              onChange={field.handleChange}
              onBlur={field.handleBlur}
              isError={
                field.state.meta.isTouched && field.state.meta.errors.length > 0
              }
              helperText={field.state.meta.errors[0]?.message}
            />
          )}
        />

        <form.Field
          name="email"
          children={(field) => (
            <FormField
              required
              label="이메일"
              type="email"
              placeholder="이메일을 입력하세요"
              value={field.state.value}
              onChange={field.handleChange}
              onBlur={field.handleBlur}
              isError={
                field.state.meta.isTouched && field.state.meta.errors.length > 0
              }
              helperText={field.state.meta.errors[0]?.message}
            />
          )}
        />

        <form.Field
          name="yearsOfExperience"
          children={(field) => (
            <FormField
              required
              label="경력"
              type="select"
              placeholder="경력을 선택하세요"
              value={field.state.value || ''}
              onChange={(value) => value && field.handleChange(value)}
              onBlur={field.handleBlur}
              isError={
                field.state.meta.isTouched && field.state.meta.errors.length > 0
              }
              helperText={field.state.meta.errors[0]?.message}
              options={[
                { value: '0-3 years', label: '0-3년' },
                { value: '4-7 years', label: '4-7년' },
                { value: '8+ years', label: '8년 이상' },
              ]}
            />
          )}
        />

        <form.Field
          name="link"
          children={(field) => (
            <FormField
              label="Github 링크"
              placeholder="Github 링크를 입력하세요 (선택사항)"
              value={field.state.value || ''}
              onChange={field.handleChange}
              onBlur={field.handleBlur}
              isError={
                field.state.meta.isTouched && field.state.meta.errors.length > 0
              }
              helperText={field.state.meta.errors[0]?.message}
            />
          )}
        />

        <div className="flex gap-3 pt-4 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="flex-1"
          >
            취소
          </Button>
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <Button type="submit" disabled={!canSubmit} className="flex-1">
                {isSubmitting ? '저장 중...' : '저장'}
              </Button>
            )}
          />
        </div>
      </form>
    </div>
  );
};
