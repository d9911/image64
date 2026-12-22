# Image64 — Development Plan

This document tracks known issues, planned improvements, and future development tasks.

## TASK-001 — Automatic Image-to-Base64 Conversion

**Status:** Done  
**Priority:** High  
**Category:** UX / Functionality  
**Component:** Image-to-Base64 Converter

### Problem

Currently, users must perform two separate actions to convert an image to Base64:

1. Select an image using the upload button.
2. Click the "Image → Base64" button to initiate conversion.

The second action is redundant and creates unnecessary friction in the user experience.

### Expected Behavior

The image should be automatically converted to Base64 immediately after the user selects a valid image.

The conversion process should require no additional manual interaction.

### Proposed User Flow

1. The user clicks "Upload image".
2. The user selects an image from their device.
3. The application reads and processes the selected image.
4. A loading indicator is displayed while processing, if necessary.
5. The generated Base64 Data URL automatically appears in the output field.

### Implementation Checklist

- [x] Trigger conversion automatically through the file input `change` event.
- [x] Remove the redundant "Image → Base64" button.
- [ ] Add a loading or processing state (not needed so far: a 5.5 MB file took about 2 seconds in the test).
- [x] Display the generated Base64 output automatically.
- [x] Automatically regenerate the output when another image is selected.
- [x] Handle invalid files and file-reading errors.
- [x] Prevent outdated conversion results from overwriting newer results.
- [x] Preserve client-side processing without uploading files to a server.
- [x] Update affected interface translations.
- [ ] Verify desktop and mobile compatibility (checked in Chromium only).
- [x] Ensure the existing Base64-to-Image functionality remains unaffected.

### Affected Files

- `index.html`
- `src/features/converter/`
- `src/features/language/locales/`
- `src/features/converter/converter.css`

### Acceptance Criteria

- Selecting a valid image automatically generates its Base64 Data URL.
- No additional conversion button is required.
- The interface communicates processing and error states clearly.
- Selecting another image replaces the previous output.
- All image processing remains local to the browser.

### Expected Result

A faster, simpler, and more intuitive image conversion experience with fewer unnecessary user interactions.
