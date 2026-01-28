"use client";

import { FaqFooterSchema, faqFooterSchema } from "@/schemas";
import {
  Accordion,
  AccordionItem,
  Button,
  Card,
  CardBody,
  CardFooter,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { MultilingualInput } from "@workspace/ui";
import { Trash2 } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";

export function FaqInput() {
  const { locale } = useI18n();

  const { control, setValue, watch, handleSubmit } = useForm<FaqFooterSchema>({
    resolver: zodResolver(faqFooterSchema({ locale })),
  });

  const { buttons } = locale.common.global;
  const { faq, question, answer } = locale.user.footer;

  const { question_ar, question_en, answer_ar, answer_en, faqs } = watch();

  const faqsIsDisabled =
    !question_ar || !question_en || !answer_ar || !answer_en;

  const handleAddFaq = () => {
    if (!question_ar || !question_en || !answer_ar || !answer_en) return;

    setValue("faqs", [
      ...(faqs || []),
      {
        id: crypto.randomUUID(),
        question_ar,
        question_en,
        answer_ar,
        answer_en,
      },
    ]);

    setValue("question_ar", "");
    setValue("question_en", "");
    setValue("answer_ar", "");
    setValue("answer_en", "");
  };

  const onSubmit = () => {};

  return (
    <Accordion variant="bordered" as="form" onSubmit={handleSubmit(onSubmit)}>
      <AccordionItem
        key="faq"
        title={<p className="font-semibold text-gray-500">{faq}</p>}
        classNames={{
          content: "flex flex-col gap-3",
        }}
      >
        <Button
          color="primary"
          variant="bordered"
          size="sm"
          onPress={handleAddFaq}
          isDisabled={faqsIsDisabled}
          disabled={faqsIsDisabled}
          className="w-fit"
        >
          {buttons?.add}
        </Button>

        <div className="grid md:grid-cols-2 gap-5 pb-3">
          <MultilingualInput
            control={control}
            nameAr="question_ar"
            nameEn="question_en"
            label={question}
            inputType="input"
            isRequiredAr
            isRequiredEn
            defaultExpandedKeys={["lang"]}
            titleClassNames="font-bold text-gray-500"
          />

          <MultilingualInput
            control={control}
            nameAr="answer_ar"
            nameEn="answer_en"
            label={answer}
            inputType="input"
            isRequiredAr
            isRequiredEn
            defaultExpandedKeys={["lang"]}
            titleClassNames="font-bold text-gray-500"
          />

          <ul className="flex flex-wrap gap-3 items-center col-span-full">
            {faqs?.map((faq) => (
              <Card
                key={faq?.id}
                shadow="none"
                className="h-full min-w-32 max-w-64"
              >
                <CardBody className="flex flex-col gap-2">
                  <p className="text-start text-lg font-bold text-gray-500">
                    {faq?.question_ar}
                  </p>
                  <p className="text-start text-sm text-gray-500">
                    {faq?.answer_ar}
                  </p>
                </CardBody>

                <CardFooter className="flex items-center justify-end">
                  <Button
                    startContent={<Trash2 className="size-4" />}
                    size="sm"
                    isIconOnly
                    variant="flat"
                    color="danger"
                    onPress={() => {
                      setValue(
                        "faqs",
                        faqs?.filter((f) => f?.id !== faq?.id),
                      );
                    }}
                  />
                </CardFooter>
              </Card>
            ))}
          </ul>
        </div>

        <Button type="submit" color="primary" className="w-fit self-end">
          {buttons?.save}
        </Button>
      </AccordionItem>
    </Accordion>
  );
}
