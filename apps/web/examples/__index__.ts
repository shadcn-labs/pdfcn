import type { ComponentType } from "react";

import bloodpdf_alert from "@/examples/bloodpdf/alert";
import bloodpdf_badge from "@/examples/bloodpdf/badge";
import bloodpdf_card from "@/examples/bloodpdf/card";
import bloodpdf_data_table from "@/examples/bloodpdf/data-table";
import bloodpdf_divider from "@/examples/bloodpdf/divider";
import bloodpdf_event_agenda from "@/examples/bloodpdf/event-agenda";
import bloodpdf_event_ticket from "@/examples/bloodpdf/event-ticket";
import bloodpdf_form from "@/examples/bloodpdf/form";
import bloodpdf_gift_certificate from "@/examples/bloodpdf/gift-certificate";
import bloodpdf_graph from "@/examples/bloodpdf/graph";
import bloodpdf_heading from "@/examples/bloodpdf/heading";
import bloodpdf_invoice_classic from "@/examples/bloodpdf/invoice-classic";
import bloodpdf_invoice_consultant from "@/examples/bloodpdf/invoice-consultant";
import bloodpdf_invoice_corporate from "@/examples/bloodpdf/invoice-corporate";
import bloodpdf_invoice_creative from "@/examples/bloodpdf/invoice-creative";
import bloodpdf_invoice_minimal from "@/examples/bloodpdf/invoice-minimal";
import bloodpdf_invoice_modern from "@/examples/bloodpdf/invoice-modern";
import bloodpdf_keep_together from "@/examples/bloodpdf/keep-together";
import bloodpdf_key_value from "@/examples/bloodpdf/key-value";
import bloodpdf_lesson_plan from "@/examples/bloodpdf/lesson-plan";
import bloodpdf_link from "@/examples/bloodpdf/link";
import bloodpdf_list from "@/examples/bloodpdf/list";
import bloodpdf_medical_intake_form from "@/examples/bloodpdf/medical-intake-form";
import bloodpdf_meeting_minutes from "@/examples/bloodpdf/meeting-minutes";
import bloodpdf_packing_slip from "@/examples/bloodpdf/packing-slip";
import bloodpdf_page_break from "@/examples/bloodpdf/page-break";
import bloodpdf_page_footer from "@/examples/bloodpdf/page-footer";
import bloodpdf_page_header from "@/examples/bloodpdf/page-header";
import bloodpdf_page_number from "@/examples/bloodpdf/page-number";
import bloodpdf_pdf_image from "@/examples/bloodpdf/pdf-image";
import bloodpdf_press_release from "@/examples/bloodpdf/press-release";
import bloodpdf_qrcode from "@/examples/bloodpdf/qrcode";
import bloodpdf_report_financial from "@/examples/bloodpdf/report-financial";
import bloodpdf_report_marketing from "@/examples/bloodpdf/report-marketing";
import bloodpdf_report_operations from "@/examples/bloodpdf/report-operations";
import bloodpdf_report_security from "@/examples/bloodpdf/report-security";
import bloodpdf_section from "@/examples/bloodpdf/section";
import bloodpdf_shipping_label from "@/examples/bloodpdf/shipping-label";
import bloodpdf_signature from "@/examples/bloodpdf/signature";
import bloodpdf_stack from "@/examples/bloodpdf/stack";
import bloodpdf_table from "@/examples/bloodpdf/table";
import bloodpdf_text from "@/examples/bloodpdf/text";
import bloodpdf_watermark from "@/examples/bloodpdf/watermark";
import bloodpdf_work_order from "@/examples/bloodpdf/work-order";
import forme_alert from "@/examples/forme/alert";
import forme_badge from "@/examples/forme/badge";
import forme_barcode from "@/examples/forme/barcode";
import forme_card from "@/examples/forme/card";
import forme_certificate from "@/examples/forme/certificate";
import forme_code from "@/examples/forme/code";
import forme_columns from "@/examples/forme/columns";
import forme_data_table from "@/examples/forme/data-table";
import forme_divider from "@/examples/forme/divider";
import forme_event_agenda from "@/examples/forme/event-agenda";
import forme_event_ticket from "@/examples/forme/event-ticket";
import forme_form from "@/examples/forme/form";
import forme_gift_certificate from "@/examples/forme/gift-certificate";
import forme_graph from "@/examples/forme/graph";
import forme_heading from "@/examples/forme/heading";
import forme_invoice_classic from "@/examples/forme/invoice-classic";
import forme_invoice_consultant from "@/examples/forme/invoice-consultant";
import forme_invoice_corporate from "@/examples/forme/invoice-corporate";
import forme_invoice_creative from "@/examples/forme/invoice-creative";
import forme_invoice_minimal from "@/examples/forme/invoice-minimal";
import forme_invoice_modern from "@/examples/forme/invoice-modern";
import forme_keep_together from "@/examples/forme/keep-together";
import forme_key_value from "@/examples/forme/key-value";
import forme_lesson_plan from "@/examples/forme/lesson-plan";
import forme_link from "@/examples/forme/link";
import forme_list from "@/examples/forme/list";
import forme_medical_intake_form from "@/examples/forme/medical-intake-form";
import forme_meeting_minutes from "@/examples/forme/meeting-minutes";
import forme_packing_slip from "@/examples/forme/packing-slip";
import forme_page_break from "@/examples/forme/page-break";
import forme_page_footer from "@/examples/forme/page-footer";
import forme_page_header from "@/examples/forme/page-header";
import forme_page_number from "@/examples/forme/page-number";
import forme_pdf_image from "@/examples/forme/pdf-image";
import forme_press_release from "@/examples/forme/press-release";
import forme_progress from "@/examples/forme/progress";
import forme_qrcode from "@/examples/forme/qrcode";
import forme_quote from "@/examples/forme/quote";
import forme_receipt from "@/examples/forme/receipt";
import forme_report_financial from "@/examples/forme/report-financial";
import forme_report_marketing from "@/examples/forme/report-marketing";
import forme_report_operations from "@/examples/forme/report-operations";
import forme_report_security from "@/examples/forme/report-security";
import forme_section from "@/examples/forme/section";
import forme_shipping_label from "@/examples/forme/shipping-label";
import forme_signature from "@/examples/forme/signature";
import forme_spacer from "@/examples/forme/spacer";
import forme_stack from "@/examples/forme/stack";
import forme_stats from "@/examples/forme/stats";
import forme_table from "@/examples/forme/table";
import forme_text from "@/examples/forme/text";
import forme_title from "@/examples/forme/title";
import forme_totals from "@/examples/forme/totals";
import forme_watermark from "@/examples/forme/watermark";
import forme_work_order from "@/examples/forme/work-order";
import inkoxide_alert from "@/examples/inkoxide/alert";
import inkoxide_badge from "@/examples/inkoxide/badge";
import inkoxide_barcode from "@/examples/inkoxide/barcode";
import inkoxide_card from "@/examples/inkoxide/card";
import inkoxide_certificate from "@/examples/inkoxide/certificate";
import inkoxide_code from "@/examples/inkoxide/code";
import inkoxide_columns from "@/examples/inkoxide/columns";
import inkoxide_data_table from "@/examples/inkoxide/data-table";
import inkoxide_divider from "@/examples/inkoxide/divider";
import inkoxide_event_agenda from "@/examples/inkoxide/event-agenda";
import inkoxide_event_ticket from "@/examples/inkoxide/event-ticket";
import inkoxide_form from "@/examples/inkoxide/form";
import inkoxide_gift_certificate from "@/examples/inkoxide/gift-certificate";
import inkoxide_graph from "@/examples/inkoxide/graph";
import inkoxide_heading from "@/examples/inkoxide/heading";
import inkoxide_invoice_classic from "@/examples/inkoxide/invoice-classic";
import inkoxide_invoice_consultant from "@/examples/inkoxide/invoice-consultant";
import inkoxide_invoice_corporate from "@/examples/inkoxide/invoice-corporate";
import inkoxide_invoice_creative from "@/examples/inkoxide/invoice-creative";
import inkoxide_invoice_minimal from "@/examples/inkoxide/invoice-minimal";
import inkoxide_invoice_modern from "@/examples/inkoxide/invoice-modern";
import inkoxide_keep_together from "@/examples/inkoxide/keep-together";
import inkoxide_key_value from "@/examples/inkoxide/key-value";
import inkoxide_lesson_plan from "@/examples/inkoxide/lesson-plan";
import inkoxide_link from "@/examples/inkoxide/link";
import inkoxide_list from "@/examples/inkoxide/list";
import inkoxide_medical_intake_form from "@/examples/inkoxide/medical-intake-form";
import inkoxide_meeting_minutes from "@/examples/inkoxide/meeting-minutes";
import inkoxide_packing_slip from "@/examples/inkoxide/packing-slip";
import inkoxide_page_break from "@/examples/inkoxide/page-break";
import inkoxide_page_footer from "@/examples/inkoxide/page-footer";
import inkoxide_page_header from "@/examples/inkoxide/page-header";
import inkoxide_page_number from "@/examples/inkoxide/page-number";
import inkoxide_pdf_image from "@/examples/inkoxide/pdf-image";
import inkoxide_press_release from "@/examples/inkoxide/press-release";
import inkoxide_progress from "@/examples/inkoxide/progress";
import inkoxide_qrcode from "@/examples/inkoxide/qrcode";
import inkoxide_quote from "@/examples/inkoxide/quote";
import inkoxide_receipt from "@/examples/inkoxide/receipt";
import inkoxide_report_financial from "@/examples/inkoxide/report-financial";
import inkoxide_report_marketing from "@/examples/inkoxide/report-marketing";
import inkoxide_report_operations from "@/examples/inkoxide/report-operations";
import inkoxide_report_security from "@/examples/inkoxide/report-security";
import inkoxide_section from "@/examples/inkoxide/section";
import inkoxide_shipping_label from "@/examples/inkoxide/shipping-label";
import inkoxide_signature from "@/examples/inkoxide/signature";
import inkoxide_spacer from "@/examples/inkoxide/spacer";
import inkoxide_stack from "@/examples/inkoxide/stack";
import inkoxide_stats from "@/examples/inkoxide/stats";
import inkoxide_table from "@/examples/inkoxide/table";
import inkoxide_text from "@/examples/inkoxide/text";
import inkoxide_title from "@/examples/inkoxide/title";
import inkoxide_totals from "@/examples/inkoxide/totals";
import inkoxide_watermark from "@/examples/inkoxide/watermark";
import inkoxide_work_order from "@/examples/inkoxide/work-order";
import takumi_addresses from "@/examples/takumi/addresses";
import takumi_alert from "@/examples/takumi/alert";
import takumi_badge from "@/examples/takumi/badge";
import takumi_barcode from "@/examples/takumi/barcode";
import takumi_business_letter from "@/examples/takumi/business-letter";
import takumi_card from "@/examples/takumi/card";
import takumi_certificate from "@/examples/takumi/certificate";
import takumi_code from "@/examples/takumi/code";
import takumi_columns from "@/examples/takumi/columns";
import takumi_cover_letter from "@/examples/takumi/cover-letter";
import takumi_data_table from "@/examples/takumi/data-table";
import takumi_divider from "@/examples/takumi/divider";
import takumi_event_agenda from "@/examples/takumi/event-agenda";
import takumi_event_ticket from "@/examples/takumi/event-ticket";
import takumi_form from "@/examples/takumi/form";
import takumi_gift_certificate from "@/examples/takumi/gift-certificate";
import takumi_graph from "@/examples/takumi/graph";
import takumi_heading from "@/examples/takumi/heading";
import takumi_invoice_classic from "@/examples/takumi/invoice-classic";
import takumi_invoice_consultant from "@/examples/takumi/invoice-consultant";
import takumi_invoice_corporate from "@/examples/takumi/invoice-corporate";
import takumi_invoice_creative from "@/examples/takumi/invoice-creative";
import takumi_invoice_minimal from "@/examples/takumi/invoice-minimal";
import takumi_invoice_modern from "@/examples/takumi/invoice-modern";
import takumi_keep_together from "@/examples/takumi/keep-together";
import takumi_key_value from "@/examples/takumi/key-value";
import takumi_lesson_plan from "@/examples/takumi/lesson-plan";
import takumi_link from "@/examples/takumi/link";
import takumi_list from "@/examples/takumi/list";
import takumi_medical_intake_form from "@/examples/takumi/medical-intake-form";
import takumi_meeting_minutes from "@/examples/takumi/meeting-minutes";
import takumi_packing_slip from "@/examples/takumi/packing-slip";
import takumi_page_break from "@/examples/takumi/page-break";
import takumi_page_footer from "@/examples/takumi/page-footer";
import takumi_page_header from "@/examples/takumi/page-header";
import takumi_page_number from "@/examples/takumi/page-number";
import takumi_pdf_image from "@/examples/takumi/pdf-image";
import takumi_press_release from "@/examples/takumi/press-release";
import takumi_progress from "@/examples/takumi/progress";
import takumi_project_proposal from "@/examples/takumi/project-proposal";
import takumi_qrcode from "@/examples/takumi/qrcode";
import takumi_quarterly_report from "@/examples/takumi/quarterly-report";
import takumi_quote from "@/examples/takumi/quote";
import takumi_quote_estimate from "@/examples/takumi/quote-estimate";
import takumi_receipt from "@/examples/takumi/receipt";
import takumi_report_financial from "@/examples/takumi/report-financial";
import takumi_report_marketing from "@/examples/takumi/report-marketing";
import takumi_report_operations from "@/examples/takumi/report-operations";
import takumi_report_security from "@/examples/takumi/report-security";
import takumi_resume from "@/examples/takumi/resume";
import takumi_section from "@/examples/takumi/section";
import takumi_shipping_label from "@/examples/takumi/shipping-label";
import takumi_signature from "@/examples/takumi/signature";
import takumi_spacer from "@/examples/takumi/spacer";
import takumi_stack from "@/examples/takumi/stack";
import takumi_stats from "@/examples/takumi/stats";
import takumi_table from "@/examples/takumi/table";
import takumi_text from "@/examples/takumi/text";
import takumi_timeline from "@/examples/takumi/timeline";
import takumi_title from "@/examples/takumi/title";
import takumi_totals from "@/examples/takumi/totals";
import takumi_watermark from "@/examples/takumi/watermark";
import takumi_work_order from "@/examples/takumi/work-order";
import type { BaseName } from "@/registry/bases";

type DemoMap = Record<string, ComponentType>;

export const demos: Record<BaseName, DemoMap> = {
  bloodpdf: {
    alert: bloodpdf_alert,
    badge: bloodpdf_badge,
    card: bloodpdf_card,
    "data-table": bloodpdf_data_table,
    divider: bloodpdf_divider,
    "event-agenda": bloodpdf_event_agenda,
    "event-ticket": bloodpdf_event_ticket,
    form: bloodpdf_form,
    "gift-certificate": bloodpdf_gift_certificate,
    graph: bloodpdf_graph,
    heading: bloodpdf_heading,
    "invoice-classic": bloodpdf_invoice_classic,
    "invoice-consultant": bloodpdf_invoice_consultant,
    "invoice-corporate": bloodpdf_invoice_corporate,
    "invoice-creative": bloodpdf_invoice_creative,
    "invoice-minimal": bloodpdf_invoice_minimal,
    "invoice-modern": bloodpdf_invoice_modern,
    "keep-together": bloodpdf_keep_together,
    "key-value": bloodpdf_key_value,
    "lesson-plan": bloodpdf_lesson_plan,
    link: bloodpdf_link,
    list: bloodpdf_list,
    "medical-intake-form": bloodpdf_medical_intake_form,
    "meeting-minutes": bloodpdf_meeting_minutes,
    "packing-slip": bloodpdf_packing_slip,
    "page-break": bloodpdf_page_break,
    "page-footer": bloodpdf_page_footer,
    "page-header": bloodpdf_page_header,
    "page-number": bloodpdf_page_number,
    "pdf-image": bloodpdf_pdf_image,
    "press-release": bloodpdf_press_release,
    qrcode: bloodpdf_qrcode,
    "report-financial": bloodpdf_report_financial,
    "report-marketing": bloodpdf_report_marketing,
    "report-operations": bloodpdf_report_operations,
    "report-security": bloodpdf_report_security,
    section: bloodpdf_section,
    "shipping-label": bloodpdf_shipping_label,
    signature: bloodpdf_signature,
    stack: bloodpdf_stack,
    table: bloodpdf_table,
    text: bloodpdf_text,
    watermark: bloodpdf_watermark,
    "work-order": bloodpdf_work_order,
  },
  forme: {
    alert: forme_alert,
    badge: forme_badge,
    barcode: forme_barcode,
    card: forme_card,
    certificate: forme_certificate,
    code: forme_code,
    columns: forme_columns,
    "data-table": forme_data_table,
    divider: forme_divider,
    "event-agenda": forme_event_agenda,
    "event-ticket": forme_event_ticket,
    form: forme_form,
    "gift-certificate": forme_gift_certificate,
    graph: forme_graph,
    heading: forme_heading,
    "invoice-classic": forme_invoice_classic,
    "invoice-consultant": forme_invoice_consultant,
    "invoice-corporate": forme_invoice_corporate,
    "invoice-creative": forme_invoice_creative,
    "invoice-minimal": forme_invoice_minimal,
    "invoice-modern": forme_invoice_modern,
    "keep-together": forme_keep_together,
    "key-value": forme_key_value,
    "lesson-plan": forme_lesson_plan,
    link: forme_link,
    list: forme_list,
    "medical-intake-form": forme_medical_intake_form,
    "meeting-minutes": forme_meeting_minutes,
    "packing-slip": forme_packing_slip,
    "page-break": forme_page_break,
    "page-footer": forme_page_footer,
    "page-header": forme_page_header,
    "page-number": forme_page_number,
    "pdf-image": forme_pdf_image,
    "press-release": forme_press_release,
    progress: forme_progress,
    qrcode: forme_qrcode,
    quote: forme_quote,
    receipt: forme_receipt,
    "report-financial": forme_report_financial,
    "report-marketing": forme_report_marketing,
    "report-operations": forme_report_operations,
    "report-security": forme_report_security,
    section: forme_section,
    "shipping-label": forme_shipping_label,
    signature: forme_signature,
    spacer: forme_spacer,
    stack: forme_stack,
    stats: forme_stats,
    table: forme_table,
    text: forme_text,
    title: forme_title,
    totals: forme_totals,
    watermark: forme_watermark,
    "work-order": forme_work_order,
  },
  inkoxide: {
    alert: inkoxide_alert,
    badge: inkoxide_badge,
    barcode: inkoxide_barcode,
    card: inkoxide_card,
    certificate: inkoxide_certificate,
    code: inkoxide_code,
    columns: inkoxide_columns,
    "data-table": inkoxide_data_table,
    divider: inkoxide_divider,
    "event-agenda": inkoxide_event_agenda,
    "event-ticket": inkoxide_event_ticket,
    form: inkoxide_form,
    "gift-certificate": inkoxide_gift_certificate,
    graph: inkoxide_graph,
    heading: inkoxide_heading,
    "invoice-classic": inkoxide_invoice_classic,
    "invoice-consultant": inkoxide_invoice_consultant,
    "invoice-corporate": inkoxide_invoice_corporate,
    "invoice-creative": inkoxide_invoice_creative,
    "invoice-minimal": inkoxide_invoice_minimal,
    "invoice-modern": inkoxide_invoice_modern,
    "keep-together": inkoxide_keep_together,
    "key-value": inkoxide_key_value,
    "lesson-plan": inkoxide_lesson_plan,
    link: inkoxide_link,
    list: inkoxide_list,
    "medical-intake-form": inkoxide_medical_intake_form,
    "meeting-minutes": inkoxide_meeting_minutes,
    "packing-slip": inkoxide_packing_slip,
    "page-break": inkoxide_page_break,
    "page-footer": inkoxide_page_footer,
    "page-header": inkoxide_page_header,
    "page-number": inkoxide_page_number,
    "pdf-image": inkoxide_pdf_image,
    "press-release": inkoxide_press_release,
    progress: inkoxide_progress,
    qrcode: inkoxide_qrcode,
    quote: inkoxide_quote,
    receipt: inkoxide_receipt,
    "report-financial": inkoxide_report_financial,
    "report-marketing": inkoxide_report_marketing,
    "report-operations": inkoxide_report_operations,
    "report-security": inkoxide_report_security,
    section: inkoxide_section,
    "shipping-label": inkoxide_shipping_label,
    signature: inkoxide_signature,
    spacer: inkoxide_spacer,
    stack: inkoxide_stack,
    stats: inkoxide_stats,
    table: inkoxide_table,
    text: inkoxide_text,
    title: inkoxide_title,
    totals: inkoxide_totals,
    watermark: inkoxide_watermark,
    "work-order": inkoxide_work_order,
  },
  takumi: {
    addresses: takumi_addresses,
    alert: takumi_alert,
    badge: takumi_badge,
    barcode: takumi_barcode,
    "business-letter": takumi_business_letter,
    card: takumi_card,
    certificate: takumi_certificate,
    code: takumi_code,
    columns: takumi_columns,
    "cover-letter": takumi_cover_letter,
    "data-table": takumi_data_table,
    divider: takumi_divider,
    "event-agenda": takumi_event_agenda,
    "event-ticket": takumi_event_ticket,
    form: takumi_form,
    "gift-certificate": takumi_gift_certificate,
    graph: takumi_graph,
    heading: takumi_heading,
    "invoice-classic": takumi_invoice_classic,
    "invoice-consultant": takumi_invoice_consultant,
    "invoice-corporate": takumi_invoice_corporate,
    "invoice-creative": takumi_invoice_creative,
    "invoice-minimal": takumi_invoice_minimal,
    "invoice-modern": takumi_invoice_modern,
    "keep-together": takumi_keep_together,
    "key-value": takumi_key_value,
    "lesson-plan": takumi_lesson_plan,
    link: takumi_link,
    list: takumi_list,
    "medical-intake-form": takumi_medical_intake_form,
    "meeting-minutes": takumi_meeting_minutes,
    "packing-slip": takumi_packing_slip,
    "page-break": takumi_page_break,
    "page-footer": takumi_page_footer,
    "page-header": takumi_page_header,
    "page-number": takumi_page_number,
    "pdf-image": takumi_pdf_image,
    "press-release": takumi_press_release,
    progress: takumi_progress,
    "project-proposal": takumi_project_proposal,
    qrcode: takumi_qrcode,
    "quarterly-report": takumi_quarterly_report,
    quote: takumi_quote,
    "quote-estimate": takumi_quote_estimate,
    receipt: takumi_receipt,
    "report-financial": takumi_report_financial,
    "report-marketing": takumi_report_marketing,
    "report-operations": takumi_report_operations,
    "report-security": takumi_report_security,
    resume: takumi_resume,
    section: takumi_section,
    "shipping-label": takumi_shipping_label,
    signature: takumi_signature,
    spacer: takumi_spacer,
    stack: takumi_stack,
    stats: takumi_stats,
    table: takumi_table,
    text: takumi_text,
    timeline: takumi_timeline,
    title: takumi_title,
    totals: takumi_totals,
    watermark: takumi_watermark,
    "work-order": takumi_work_order,
  },
};

export type DemoName = string;
