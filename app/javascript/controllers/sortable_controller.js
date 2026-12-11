import { Controller } from "@hotwired/stimulus"
import Sortable from "sortablejs"

export default class SortableController extends Controller {
  static targets = ["container"]
  static values = {
    handleSelector: { type: String, default: ".ui-sortable-handle" },
    group: { type: String },
  }

  connect() {
    this.sortable = Sortable.create(this.containerTarget, {
      animation: 150,
      onEnd: this.reorder.bind(this),
      handle: this.handleSelectorValue,
    })

    if (this.groupValue !== null && this.groupValue !== "") {
      this.sortable.options.group = this.groupValue
      this.sortable.options.fallbackOnBody = true
      this.sortable.options.swapThreshold = 0.65
    }

    console.debug(this.sortable.options)
  }

  reorder(event) {
    this.containerTarget.querySelectorAll(":scope > [data-sortable-item]").forEach((item, index) => {
      const positionField = item.querySelector(":scope > [data-sortable-field]")
      positionField.value = index + 1
    })

   // 	// Element dragging ended
  	// onEnd: function (/**Event*/evt) {
  	// 	var itemEl = evt.item;  // dragged HTMLElement
  	// 	evt.to;    // target list
  	// 	evt.from;  // previous list
  	// 	evt.oldIndex;  // element's old index within old parent
  	// 	evt.newIndex;  // element's new index within new parent
  	// 	evt.oldDraggableIndex; // element's old index within old parent, only counting draggable elements
  	// 	evt.newDraggableIndex; // element's new index within new parent, only counting draggable elements
  	// 	evt.clone // the clone element
  	// 	evt.pullMode;  // when item is in another sortable: `"clone"` if cloning, `true` if moving
  	// },
  }
}
