/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from "react";

interface ScrollToTopProps {
  trigger: string | number;
}

export default function ScrollToTop({ trigger }: ScrollToTopProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [trigger]);

  return null;
}
