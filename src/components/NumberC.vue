<template>
  <div>
    <div class="div_row">
      <div class="button2 div_color_white" @click="onButton7">
        <span class="span_font_40 span_color_black">7</span>
      </div>
      <div class="button2 div_color_white" @click="onButton8">
        <span class="span_font_40 span_color_black">8</span>
      </div>
      <div class="button2 div_color_white" @click="onButton9">
        <span class="span_font_40 span_color_black">9</span>
      </div>
      <div class="button2 div_color_white" @click="onButtonMul">
        <span class="span_font_40 span_color_black">×</span>
      </div>
    </div>
    <div class="div_row">
      <div class="button2 div_color_white" @click="onButton4">
        <span class="span_font_40 span_color_black">4</span>
      </div>
      <div class="button2 div_color_white" @click="onButton5">
        <span class="span_font_40 span_color_black">5</span>
      </div>
      <div class="button2 div_color_white" @click="onButton6">
        <span class="span_font_40 span_color_black">6</span>
      </div>
      <div class="button2 div_color_white" @click="onButtonSub">
        <span class="span_font_40 span_color_black">-</span>
      </div>
    </div>
    <div class="div_row">
      <div class="button2 div_color_white" @click="onButton1">
        <span class="span_font_40 span_color_black">1</span>
      </div>
      <div class="button2 div_color_white" @click="onButton2">
        <span class="span_font_40 span_color_black">2</span>
      </div>
      <div class="button2 div_color_white" @click="onButton3">
        <span class="span_font_40 span_color_black">3</span>
      </div>
      <div class="button2 div_color_white" @click="onButtonAdd">
        <span class="span_font_40 span_color_black">+</span>
      </div>
    </div>
    <div class="div_row">
      <div class="button3 div_color_white" @click="onButtonNegative">
        <span class="span_font_40 span_color_black">+/-</span>
      </div>
      <div class="button3 div_color_white" @click="onButton0">
        <span class="span_font_40 span_color_black">0</span>
      </div>
      <div class="button3 div_color_white" @click="onButtonPoint">
        <span class="span_font_40 span_color_black">.</span>
      </div>
      <div class="button3 div_color_white" @click="onButtonEqual">
        <span class="span_font_40 span_color_red">=</span>
      </div>
    </div>
  </div>
</template>

<script>
import {
  opTypeSet,
  opTypeMul,
  opTypeSub,
  opTypeAdd
} from '../store/calc'

export default {
  name: 'NumberC',
  props: {
    calcNumberService: {
      type: Object,
      required: true
    }
  },
  methods: {
    onButtonNumber (func) {
      if (!this.$store.getters['calc/errorFlag']) {
        func()
      }
    },
    onButtonMul () {
      this.onButtonNumber(() => {
        this.calcNumberService.setOp(opTypeMul)
      })
    },
    onButtonSub () {
      this.onButtonNumber(() => {
        this.calcNumberService.setOp(opTypeSub)
      })
    },
    onButtonAdd () {
      this.onButtonNumber(() => {
        this.calcNumberService.setOp(opTypeAdd)
      })
    },
    onButton0 () {
      this.onButtonNumber(() => {
        this.calcNumberService.addNumber('0')
      })
    },
    onButton1 () {
      this.onButtonNumber(() => {
        this.calcNumberService.addNumber('1')
      })
    },
    onButton2 () {
      this.onButtonNumber(() => {
        this.calcNumberService.addNumber('2')
      })
    },
    onButton3 () {
      this.onButtonNumber(() => {
        this.calcNumberService.addNumber('3')
      })
    },
    onButton4 () {
      this.onButtonNumber(() => {
        this.calcNumberService.addNumber('4')
      })
    },
    onButton5 () {
      this.onButtonNumber(() => {
        this.calcNumberService.addNumber('5')
      })
    },
    onButton6 () {
      this.onButtonNumber(() => {
        this.calcNumberService.addNumber('6')
      })
    },
    onButton7 () {
      this.onButtonNumber(() => {
        this.calcNumberService.addNumber('7')
      })
    },
    onButton8 () {
      this.onButtonNumber(() => {
        this.calcNumberService.addNumber('8')
      })
    },
    onButton9 () {
      this.onButtonNumber(() => {
        this.calcNumberService.addNumber('9')
      })
    },
    onButtonPoint () {
      this.onButtonNumber(() => {
        this.calcNumberService.addPoint()
      })
    },
    onButtonNegative () {
      this.onButtonNumber(() => {
        this.calcNumberService.negative()
      })
    },
    onButtonEqual () {
      this.onButtonNumber(() => {
        this.calcNumberService.setOp(opTypeSet)
      })
    }
  },
  mounted () {
    console.log('NumberC mounted')
  },
  beforeDestroy () {
    console.log('NumberC beforeDestroy')
  }
}
</script>
