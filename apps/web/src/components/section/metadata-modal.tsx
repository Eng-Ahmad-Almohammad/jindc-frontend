"use client";

import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalProps,
} from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import React, { useRef } from "react";

export interface MetadataModalProps extends Omit<ModalProps, "children"> {
  tableName: string;
  descriptionData: string;
  onFinish?: () => void;
}

export function MetadataModal({
  tableName,
  descriptionData,
  onFinish,
  ...props
}: MetadataModalProps) {
  const { locale } = useI18n();
  const { downloadPDFText, finishText } = locale.web.section;
  const pdfRef = useRef<HTMLDivElement>(null);
  const { description, MetadataTitle } = locale.web.section;

  const downloadPDF = async () => {
    if (!pdfRef.current) return;

    const canvas = await html2canvas(pdfRef.current, {
      scale: 2, // جودة أعلى
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 10, 10, pdfWidth - 20, pdfHeight);

    pdf.save("file.pdf");
  };
  const handleFinish = () => {
    if (onFinish) {
      onFinish();
    } else if (props.onOpenChange) {
      props.onOpenChange(false);
    }
  };

  return (
    <Modal size="2xl" placement="center" scrollBehavior="inside" {...props}>
      <ModalContent className="max-h-[90vh]">
        {() => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <h2 className="text-xl font-semibold">{MetadataTitle}</h2>
            </ModalHeader>
            <ModalBody className="gap-4 py-4">
              {/* Selected Table Section */}
              <div className="border border-gray-300 rounded-md p-4">
                <p className="text-sm font-medium mb-2">الجدول المحدد:</p>
                <p className="text-base">{tableName}</p>
              </div>

              {/* Descriptive Data Section */}
              <div className="flex gap-3">
                {/* Blue vertical bar */}
                <div className="w-1 bg-green-1 rounded-full shrink-0" />

                {/* Description content */}
                <div className="flex-1" ref={pdfRef}>
                  <h3 className="text-lg font-semibold mb-3">{description}</h3>
                  <p className="text-sm leading-relaxed whitespace-pre-line">
                    {descriptionData} ||
                    {
                      "تعتبر التجارة الخارجية اللغة الأكثر وضوحاً التي تعبر عن العلاقات الاقتصادية بين الدول المبنية على أساس المصالح المشتركة ولذلك فإن الحكومات تسعى وبشكل دائم إلى استحداث أساليب علمية متطورة ذات قدرة على الرقي نحو مستقبل مشرف ليبقى شاهدا على مدى اهتمام الإنسان بكل ما هو أفضل ليخدم البشرية بالأسلوب الأفضل والمتميز.لقد سعت الحكومة الأردنية جاهدة لتطوير الأساليب المتبعة في المؤسسات والدوائر التابعة لها لتحقيق أعلى المنجزات ومنها دائرة الإحصاءات العامة ودائرة الجمارك العامة المرتبطة ارتباطا وثيقا مع قسم التجارة الخارجية في دائرة الإحصاءات العامة حيث تمت مجموعة من الإجراءات الحكومية التي تخدم هذه العملية وتسهل الإجراءات على العاملين والمواطنين وتفيد في عملية التخطيط ودراسة الجدوى الاقتصادية للمشاريع وذلك من خلال توفير قاعدة من البيانات عن أرقام التجارة الخارجية من مستوردات وصادرات ومعاد تصديره حسب الصنف وحسب البلد وجداول إحصائيه أخرى منها ما يتعلق بالترانزيت والتجارة الخارجية الأردنية لعدة سنوات وغيرها، ضمن قواعد ترميز وتدقيق معينة وذلك لتزويد صانعي القرار والباحثين بقاعدة بيانات شاملة على أعلى درجة من الدقة والوضوح."
                    }
                  </p>
                </div>
              </div>
            </ModalBody>
            <ModalFooter className="flex justify-between gap-2">
              <Button
                color="primary"
                variant="solid"
                onPress={downloadPDF}
                className="flex-1"
              >
                {downloadPDFText}
              </Button>
              <Button
                color="danger"
                variant="solid"
                onPress={handleFinish}
                className="flex-1"
              >
                {finishText}
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
