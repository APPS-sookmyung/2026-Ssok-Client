import { ComponentProps, useId } from "react";
import Input from "@/components/common/Input";

interface AuthFieldProps extends Omit<
  ComponentProps<typeof Input>,
  "id" | "size"
> {
  label: string;
}

// 라벨이 있는 인증 폼 입력창
export default function AuthField({ label, ...props }: AuthFieldProps) {
  const id = useId();

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-body-md font-semibold text-gray-700">
        {label}
      </label>
      <Input id={id} {...props} />
    </div>
  );
}
