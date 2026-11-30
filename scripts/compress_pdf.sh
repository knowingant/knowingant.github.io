#!/bin/zsh
# Shrink the photos in a PDF: ./scripts/compress_pdf.sh in.pdf out.pdf
#
# Downsamples images to 300 dpi at their printed size and re-encodes them as
# good-quality JPEGs (QFactor 0.4, no chroma subsampling). Text and vector
# graphics are untouched. Phone photos are ~4000 px wide but printed ~4 in, so
# this still cuts a diary several-fold while text in photos (slides, screens)
# stays sharp when zoomed in; plain -dPDFSETTINGS=/ebook (150 dpi) made that
# text mush.

set -euo pipefail

if (( $# != 2 )); then
  echo "Usage: $0 in.pdf out.pdf" >&2
  exit 1
fi

jpeg_dict='<< /QFactor 0.4 /Blend 1 /HSamples [1 1 1 1] /VSamples [1 1 1 1] >>'

gs -sDEVICE=pdfwrite -dPDFSETTINGS=/ebook -dNOPAUSE -dBATCH -dQUIET \
  -dColorImageResolution=300 -dGrayImageResolution=300 \
  -dAutoFilterColorImages=false -dColorImageFilter=/DCTEncode \
  -dAutoFilterGrayImages=false -dGrayImageFilter=/DCTEncode \
  -sOutputFile="$2" \
  -c "<< /ColorImageDict $jpeg_dict /GrayImageDict $jpeg_dict >> setdistillerparams" \
  -f "$1"

if [[ ! -s "$2" ]]; then
  echo "Compressed PDF was not created: $2" >&2
  exit 1
fi
