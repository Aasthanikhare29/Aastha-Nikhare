import { publicSettingsService } from "../../admin/services/adminDataService";
import { usePublicData } from "../../hooks/usePublicData";

/** Sits in the bottom bar on wide screens and in the footer where there is no bar. */
export default function Copyright({ className }) {
  const { copyrightText } = usePublicData(() => publicSettingsService.get());
  return (
    <p className={className}>
      {copyrightText || `© ${new Date().getFullYear()} Aastha Nikhare. All rights reserved.`}
    </p>
  );
}
