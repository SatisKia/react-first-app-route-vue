<template>
  <div>
    <div class="div_row">
      <div :class="'button2 div_color_' + (errorFlag ? 'red' : 'white')" @click="onButtonCE">
        <span :class="'span_font_32 span_color_' + (errorFlag ? 'white' : 'red')">CE</span>
      </div>
      <div :class="'button2 div_color_' + (errorFlag ? 'red' : 'white')" @click="onButtonC">
        <span :class="'span_font_32 span_color_' + (errorFlag ? 'white' : 'red')">C</span>
      </div>
      <div class="button2 div_color_white" @click="onButtonDEL">
        <span class="span_font_32 span_color_black">DEL</span>
      </div>
      <div class="button2 div_color_white" @click="onButtonDiv">
        <span class="span_font_40 span_color_black">÷</span>
      </div>
    </div>
  </div>
</template>

<script>
import {
  opTypeDiv
} from '../store/calc'

export default {
  name: 'NumberB',
  props: {
    calcNumberService: {
      type: Object,
      required: true
    }
  },
  data () {
    return {
      errorFlag: this.$store.getters['calc/errorFlag']
    }
  },
  methods: {
    setErrorFlag (errorFlag) {
      this.errorFlag = errorFlag
    },
    onButtonNumber (func) {
      if (!this.$store.getters['calc/errorFlag']) {
        func()
      }
    },
    onButtonClear (allFlag) {
      this.calcNumberService.clearEntry(allFlag)
    },
    onButtonCE () {
      this.onButtonClear(false)
    },
    onButtonC () {
      this.onButtonClear(true)
    },
    onButtonDEL () {
      if (!this.$store.getters['calc/errorFlag'] && this.$store.getters['calc/entryFlag']) {
        this.calcNumberService.delEntry()
      }
    },
    onButtonDiv () {
      this.onButtonNumber(() => {
        this.calcNumberService.setOp(opTypeDiv)
      })
    }
  },
  mounted () {
    console.log('NumberB mounted')
  },
  beforeDestroy () {
    console.log('NumberB beforeDestroy')
  }
}
</script>
