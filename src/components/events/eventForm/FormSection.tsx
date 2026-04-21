import { useEventForm } from "../../../hooks/events/useEventForm.ts";
import {
  eventFieldsConfig,
  eventTypeMap,
  type EventItem,
} from "../../../types/events";
import * as S from "../../../styles/style.eventsForm.ts";
import { useEventFormRender } from "../../../hooks/events/useEventFormRender.tsx";

export const FormSection = ({ data }: { data?: EventItem }) => {
  const {
    formData,
    errors,
    handleChange,
    handleSkillsChange,
    handleTextareaChange,
    handleInputChange,
    handleSubmit,
    isSubmit,
    isDelete,
  } = useEventForm(data);

  const { focusedField, setFocusedField, renderField } = useEventFormRender(
    formData,
    errors,
    handleTextareaChange,
    handleInputChange,
    handleSkillsChange,
  );

  const fields = eventFieldsConfig[formData.eventType] || [];
  return (
    <S.FormEvent onSubmit={handleSubmit}>
      <S.ImageContainer>
        <S.Image isEdit={true}>
          <S.PlusCircle />
        </S.Image>
        <S.Image isEdit={true}>
          <S.PlusCircle />
        </S.Image>
        <S.Image isEdit={true}>
          <S.PlusCircle />
        </S.Image>
        <S.Image isEdit={true}>
          <S.PlusCircle />
        </S.Image>
      </S.ImageContainer>
      <S.FormContainer>
        <S.Field>
          <S.FieldLabel
            isFocused={focusedField === "eventType"}
            hasError={!!errors.eventType}
          >
            Тип события
          </S.FieldLabel>
          <S.Select
            name="eventType"
            value={formData.eventType}
            onChange={handleChange}
            onFocus={() => setFocusedField("eventType")}
            onBlur={() => setFocusedField(null)}
            isFocused={focusedField === "eventType"}
            hasError={!!errors.eventType}
          >
            {Object.entries(eventTypeMap).map(([key, label]) => (
              <option key={key} value={Number(key)}>
                {label}
              </option>
            ))}
          </S.Select>
        </S.Field>

        {fields.map((field) => (
          <S.Field key={field.name}>
            <S.FieldLabel
              isFocused={focusedField === field.name}
              hasError={!!errors[field.name as keyof typeof errors]}
            >
              {field.label}
            </S.FieldLabel>
            {renderField(field)}
          </S.Field>
        ))}

        <S.SubmitButton type="submit" disabled={isSubmit || isDelete}>
          {isSubmit ? "Сохранение..." : "Сохранить"}
        </S.SubmitButton>
      </S.FormContainer>
    </S.FormEvent>
  );
};
